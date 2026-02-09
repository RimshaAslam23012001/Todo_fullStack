'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';

export default function HomePage() {
  const { user, isLoading } = useAuth();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 relative overflow-hidden">

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-2xl px-4 z-10">
        {/* Glassmorphism Card Effect */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-12 text-center animate-fade-in-down">
          <h1 className="text-6xl font-extrabold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent mb-6">
            Todo App
          </h1>
          <p className="mt-4 text-lg font-medium text-slate-300 tracking-wide">
            {user ? `Welcome back, ${user.email}` : 'Secure Task Management System'}
          </p>
        </div>
      </div>

      <div className="mt-12 sm:mx-auto sm:w-full sm:max-w-md px-4 z-10">
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl p-8 sm:px-10">
          {!isLoading && !user && (
            <div className="flex flex-col gap-5">
              <Link href="/register" className="w-full">
                <button className="w-full py-4 bg-linear-to-r from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.3)] text-white font-bold rounded-xl transition-all duration-300 hover:scale-105">
                  Start Now
                </button>
              </Link>

              <div className="text-slate-400 text-center my-2">OR</div>

              <Link href="/login" className="w-full">
                <button className="w-full py-3 border border-slate-800 text-slate-300 font-medium rounded-xl hover:bg-slate-800/50 transition-all duration-300 hover:scale-105">
                  Sign In
                </button>
              </Link>
            </div>
          )}

          {user && (
            <div className="text-center">
              <p className="mb-6 text-slate-300">
                User Authenticated: <span className="text-cyan-400 font-bold">{user.email}</span>
              </p>
              <Link href="/dashboard">
                <button className="w-full py-4 bg-linear-to-r from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.3)] text-white font-bold rounded-xl transition-all duration-300 hover:scale-105">
                  Access Dashboard
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Background Decorative Element (Optional) */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
    </div>
  );
}