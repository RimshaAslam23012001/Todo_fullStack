'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import GlassNavbar from '@/components/layout/glass-navbar';
import TaskManager from '@/components/tasks/task-manager';
import GlassSidebar from '@/components/layout/glass-sidebar';
import FloatingActionButton from '@/components/ui/floating-action-button';

export default function DashboardPage() {
  const { user, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  if (isLoading || isAuthenticated === null || isAuthenticated === undefined) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <svg className="animate-spin h-12 w-12 text-cyan-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-cyan-400 text-2xl font-semibold">Dashboard tayyar ho raha hai...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated === false) {
    router.replace('/login');
    return null;
  }

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  const handleAddTaskClick = () => {
    const formElement = document.getElementById('task-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <GlassNavbar />

      <div className="flex">
        <GlassSidebar user={user || undefined} onLogout={handleLogout} />

        <main className="flex-1 pb-20 md:pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-slate-50 mb-2">
                Welcome back, <span className="text-cyan-500">{user?.email ? user.email.split('@')[0] : 'there'}!</span>
              </h2>
              <p className="mt-2 text-cyan-500/80 text-lg">Manage your tasks efficiently</p>
              <div className="mt-4 h-1 w-24 bg-linear-to-r from-cyan-500 to-emerald-500 rounded-full"></div>
            </div>

            <div id="task-form">
              <TaskManager />
            </div>
          </div>
        </main>
      </div>

      <FloatingActionButton
        onClick={handleAddTaskClick}
        tooltip="Naya task add karo"
        icon={
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        }
      />
    </div>
  );
}