'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Task } from '@/types/task';
import TaskList from '@/components/tasks/task-list';
import TaskForm from '@/components/tasks/task-form';

const TasksPage: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  // Fetch tasks when component mounts
  useEffect(() => {
    if (isAuthenticated && user) {
      fetchTasks();
    }
  }, [isAuthenticated, user]);

  const fetchTasks = async () => {
    if (!user) return;

    try {
      // Don't show loading spinner for task fetching to prevent additional flickering
      // Use skeleton loading in the UI instead if needed
      // setLoading(true);

      // Use the API client to fetch user's tasks
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${user.id}/tasks`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const tasksData = await response.json();
        setTasks(tasksData);
      } else if (response.status === 401) {
        // Token might be expired, redirect to login
        localStorage.removeItem('authToken');
        router.push('/login');
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      // setLoading(false);
    }
  };

  const handleTaskCreated = (newTask: Task) => {
    setTasks([...tasks, newTask]);
  };

  const handleTaskUpdated = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const handleTaskDeleted = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const handleTaskToggled = (toggledTask: Task) => {
    setTasks(tasks.map(task =>
      task.id === toggledTask.id ? toggledTask : task
    ));
  };

  // Don't render anything if not authenticated (will be redirected by useEffect)
  // Loading states are handled by HydrationGuard and AuthGuard
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <nav className="bg-slate-900/40 backdrop-blur-md border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="shrink-0 flex items-center">
                <span className="text-xl font-semibold text-slate-50">Todo App</span>
              </div>
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                <a
                  href="/dashboard"
                  className="border-transparent text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                >
                  Dashboard
                </a>
                <a
                  href="/dashboard/tasks"
                  className="border-cyan-500 text-slate-50 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                >
                  Tasks
                </a>
              </div>
            </div>
            <div className="flex items-center">
              <div className="ml-3 relative">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-slate-400">
                    {user.email}
                  </span>
                  <button
                    onClick={() => {
                      localStorage.removeItem('authToken');
                      router.push('/login');
                    }}
                    className="ml-4 bg-rose-600 hover:bg-rose-700 text-white py-2 px-4 rounded-md text-sm font-medium"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-slate-50 sm:text-3xl sm:truncate">
                Your Tasks
              </h2>
            </div>
          </div>

          <div className="mt-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="lg:col-span-1">
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6 border-b border-slate-800">
                    <h3 className="text-lg leading-6 font-medium text-slate-50">Create New Task</h3>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <TaskForm
                      userId={user.id}
                      onTaskCreated={handleTaskCreated}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-2">
                <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6 border-b border-slate-800">
                    <h3 className="text-lg leading-6 font-medium text-slate-50">Task List</h3>
                    <p className="mt-1 max-w-2xl text-sm text-slate-400">All your tasks in one place</p>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <TaskList
                      tasks={tasks}
                      onTaskUpdated={handleTaskUpdated}
                      onTaskDeleted={handleTaskDeleted}
                      onTaskToggled={handleTaskToggled}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TasksPage;