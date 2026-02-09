'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';

interface GlassSidebarProps {
  user?: {
    email: string;
  };
  onLogout?: () => void;
}

const GlassSidebar = ({ user, onLogout }: GlassSidebarProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentFilter = searchParams.get('filter') || 'all';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', filter: 'all' },
    { name: 'All Tasks', href: '/dashboard/tasks', filter: 'all' },
    { name: 'Pending', href: '/dashboard/tasks?filter=pending', filter: 'pending' },
    { name: 'Completed', href: '/dashboard/tasks?filter=completed', filter: 'completed' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="fixed top-20 left-4 z-40 md:hidden bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-xl shadow-2xl touch-target"
        onClick={() => setIsMobileMenuOpen(true)}
        aria-label="Open sidebar menu"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white/10 backdrop-blur-xl border-r border-white/20 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-white/20">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-50">
              Todo App
            </h2>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-slate-400 hover:text-slate-50"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="mt-6">
          <ul className="space-y-1 px-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`block py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                    currentFilter === item.filter
                      ? 'bg-cyan-500/20 text-cyan-500'
                      : 'text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-500'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {user && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/20">
            <div className="flex items-center space-x-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-400 truncate">
                  {user.email}
                </p>
              </div>
              <button
                onClick={() => {
                  onLogout?.();
                  setIsMobileMenuOpen(false);
                }}
                className="inline-flex items-center p-2 rounded-md text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all duration-200 touch-target"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Desktop Sidebar */}
      <aside className="bg-white/10 backdrop-blur-xl border-r border-white/20 w-64 min-h-screen hidden md:block">
        <div className="p-6 border-b border-white/20">
          <h2 className="text-xl font-bold text-slate-50">
            Todo App
          </h2>
        </div>

        <nav className="mt-6">
          <ul className="space-y-1 px-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`block py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                    currentFilter === item.filter
                      ? 'bg-cyan-500/20 text-cyan-500'
                      : 'text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-500'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {user && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/20">
            <div className="flex items-center space-x-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-400 truncate">
                  {user.email}
                </p>
              </div>
              <button
                onClick={onLogout}
                className="inline-flex items-center p-2 rounded-md text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all duration-200 touch-target"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default GlassSidebar;