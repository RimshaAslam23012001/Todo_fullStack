'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';

import { ReactNode, useState } from 'react';

interface GlassNavbarProps {
  children?: ReactNode;
}

const GlassNavbar: React.FC<GlassNavbarProps> = ({ children }) => {
  const pathname = usePathname();
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    router.push('/login');
  };

  if (isLoading) {
    return (
      <nav className="glass-card sticky top-0 z-50 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="animate-pulse flex space-x-4">
              <div className="h-8 w-24 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white/10 backdrop-blur-xl border-b border-white/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="shrink-0 flex items-center">
              <Link href="/dashboard" className="text-xl font-bold text-slate-50">
                Todo App
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link
                href="/dashboard"
                className={`${isActive('/dashboard')
                  ? 'border-cyan-500 text-cyan-500'
                  : 'border-transparent text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500'}
                  inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200`}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/tasks"
                className={`${isActive('/dashboard/tasks')
                  ? 'border-cyan-500 text-cyan-500'
                  : 'border-transparent text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500'}
                  inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-all duration-200`}
              >
                Tasks
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-50 hover:bg-slate-700/50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cyan-500"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {children}
            {user && (
              <div className="flex items-center space-x-3">
                <div className="text-sm font-medium text-slate-400 truncate max-w-30">
                  {user.email}
                </div>
                <button
                  onClick={handleLogout}
                  className="btn-delete touch-target py-1.5 px-3 rounded-xl text-sm font-medium"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl mt-2 p-4 absolute left-0 right-0 z-50">
            <div className="flex flex-col space-y-2">
              <Link
                href="/dashboard"
                className={`${isActive('/dashboard')
                  ? 'bg-cyan-500/10 text-cyan-500'
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-cyan-500'}
                  block px-3 py-2 rounded-md text-base font-medium transition-all duration-200`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/tasks"
                className={`${isActive('/dashboard/tasks')
                  ? 'bg-cyan-500/10 text-cyan-500'
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-cyan-500'}
                  block px-3 py-2 rounded-md text-base font-medium transition-all duration-200`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tasks
              </Link>
              {user && (
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="btn-delete touch-target py-2 px-3 rounded-md text-sm font-medium w-full"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default GlassNavbar;