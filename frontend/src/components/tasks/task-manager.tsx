'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { useRouter, useSearchParams } from 'next/navigation'; // ← added useSearchParams
import GlassTaskCard from './glass-task-card';
import Toast from '@/components/ui/toast';
import { FloatingInput } from '@/components/ui/floating-input';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

const TaskManager: React.FC = () => {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams(); // ← NEW: read URL params
  const filter = searchParams.get('filter') || 'all'; // 'all', 'pending', 'completed'

  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const fetchTasks = useCallback(async () => {
    if (!isAuthenticated || !user?.id) {
      router.push('/login');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        router.push('/login');
        return;
      }

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${user.id}/tasks`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTasks(Array.isArray(data) ? data : []);
      } else if (response.status === 401) {
        localStorage.removeItem('authToken');
        router.push('/login');
      } else {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || 'Failed to fetch tasks');
      }
    } catch (err: any) {
      console.error('Fetch tasks error:', err);
      setError(err.message || 'Error loading tasks');
      showToast('Failed to load tasks', 'error');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user?.id, router, showToast]);

  useEffect(() => {
    if (!authLoading) {
      if (isAuthenticated && user?.id) {
        fetchTasks();
      } else if (!isAuthenticated) {
        router.push('/login');
      }
    }
  }, [authLoading, isAuthenticated, user?.id, fetchTasks, router]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTask.title.trim()) {
      setError('Title is required');
      showToast('Title is required', 'error');
      return;
    }

    const userId = user?.id || localStorage.getItem('userId');

    if (!userId) {
      showToast('Session expired - please login again', 'error');
      router.push('/login');
      return;
    }

    if (!localStorage.getItem('authToken')) {
      router.push('/login');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: newTask.title.trim(),
            description: newTask.description?.trim() || null,
            completed: false,
          }),
        }
      );

      if (response.ok) {
        const createdTask = await response.json();
        setTasks(prev => [createdTask, ...prev]);
        setNewTask({ title: '', description: '' });
        showToast('Task added successfully!', 'success');
      } else {
        let msg = 'Failed to add task';
        try {
          const err = await response.json();
          msg = err.detail || err.message || msg;
          console.error("Backend error:", err);
        } catch {
          msg = `Error ${response.status}`;
        }
        setError(msg);
        showToast(msg, 'error');
      }
    } catch (err) {
      console.error("Network error:", err);
      showToast('Network or server issue, please try again', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskCompletion = async (taskId: string, currentStatus: boolean) => {
    if (!user?.id) return router.push('/login');

    try {
      const token = localStorage.getItem('authToken');
      if (!token) return router.push('/login');

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${user.id}/tasks/${taskId}/complete`,
        {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map(t => (t.id === taskId ? { ...t, completed: !currentStatus } : t)));
        showToast(`Task ${!currentStatus ? 'completed' : 'marked as pending'}`, 'success');
      } else if (response.status === 401) {
        localStorage.removeItem('authToken');
        router.push('/login');
      } else {
        showToast('Failed to update task status', 'error');
      }
    } catch (err) {
      console.error('Toggle task error:', err);
      showToast('Error updating task', 'error');
    }
  };

  const deleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    if (!user?.id) return router.push('/login');

    try {
      const token = localStorage.getItem('authToken');
      if (!token) return router.push('/login');

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${user.id}/tasks/${taskId}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        setTasks(tasks.filter(t => t.id !== taskId));
        showToast('Task deleted successfully', 'success');
      } else if (response.status === 401) {
        localStorage.removeItem('authToken');
        router.push('/login');
      } else {
        showToast('Failed to delete task', 'error');
      }
    } catch (err) {
      console.error('Delete task error:', err);
      showToast('Error deleting task', 'error');
    }
  };

  const updateTask = async (taskId: string, title: string, description: string) => {
    if (!user?.id) return router.push('/login');

    try {
      const token = localStorage.getItem('authToken');
      if (!token) return router.push('/login');

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/${user.id}/tasks/${taskId}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ title, description }),
        }
      );

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(tasks.map(t => (t.id === taskId ? updatedTask : t)));
        showToast('Task updated successfully', 'success');
      } else if (response.status === 401) {
        localStorage.removeItem('authToken');
        router.push('/login');
      } else {
        showToast('Failed to update task', 'error');
      }
    } catch (err) {
      console.error('Update task error:', err);
      showToast('Error updating task', 'error');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  // Filter tasks based on URL ?filter= param
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all' or no filter
  });

  return (
    <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-3xl overflow-hidden">
      <div className="p-4 sm:p-6 border-b border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-50">
              {filter === 'pending' ? 'Pending Tasks' :
               filter === 'completed' ? 'Completed Tasks' :
               'Your Tasks'}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {filter === 'pending' ? `${filteredTasks.length} pending` :
               filter === 'completed' ? `${filteredTasks.length} completed` :
               `Manage your personal tasks • ${tasks.filter(t => !t.completed).length} pending`}
            </p>
          </div>
          <div className="text-sm font-medium px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full self-start sm:self-auto">
            {filteredTasks.length} shown
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-rose-500/20 border-l-4 border-rose-500 text-rose-400 p-4 m-4 rounded-r-lg" role="alert">
          <p>{error}</p>
        </div>
      )}

      {/* Task Creation Form – only show when not filtering completed (optional) */}
      {filter !== 'completed' && (
        <div className="p-4 sm:p-6 border-b border-slate-800">
          <form onSubmit={handleCreateTask} className="space-y-4">
            <div>
              <FloatingInput
                id="title"
                type="text"
                placeholder="What needs to be done?"
                label="Task Title *"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                className="text-slate-50"
                required
              />
            </div>

            <div>
              <FloatingInput
                id="description"
                as="textarea"
                placeholder="Additional details..."
                label="Description (Optional)"
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                rows={3}
                className="text-slate-50"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className={`w-full sm:w-auto bg-linear-to-r from-cyan-500 to-blue-600 shadow-[0_0_15px_rgba(6,182,212,0.3)] text-white py-3 px-6 rounded-xl font-bold transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 ${
                  loading ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" className="opacity-25" />
                    <path fill="currentColor" d="M4 12a8 8 0 018-8v8z" className="opacity-75" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                )}
                {loading ? 'Adding...' : 'Add Task'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Task List */}
      <div className="p-4 sm:p-6">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <div className="relative">
              <svg className="w-32 h-32 mx-auto mb-6 text-cyan-500 opacity-80" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,50 Q25,30 50,50 T100,50 V100 H0 Z" fill="currentColor" opacity="0.4" />
                <path d="M0,60 Q25,40 50,60 T100,60 V100 H0 Z" fill="currentColor" opacity="0.3" />
                <path d="M0,70 Q25,50 50,70 T100,70 V100 H0 Z" fill="currentColor" opacity="0.2" />
                <circle cx="70" cy="30" r="5" fill="currentColor" opacity="0.6" />
                <circle cx="72" cy="28" r="1.5" fill="#0f172a" />
              </svg>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-50">
              {filter === 'pending' ? 'No pending tasks' :
               filter === 'completed' ? 'No completed tasks' :
               'No tasks yet'}
            </h3>
            <p className="mt-2 text-slate-400">
              {filter === 'pending' ? 'All tasks are completed! Great job!' :
               filter === 'completed' ? 'Complete some tasks to see them here!' :
               'Add your first task to get started!'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((task) => (
              <GlassTaskCard
                key={task.id}
                id={task.id}
                title={task.title}
                description={task.description}
                completed={task.completed}
                createdAt={task.created_at}
                updatedAt={task.updated_at}
                onToggleComplete={toggleTaskCompletion}
                onDelete={deleteTask}
                onEdit={updateTask}
              />
            ))}
          </div>
        )}
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default TaskManager;