'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import RegisterForm from '@/components/auth/register-form';
import Link from 'next/link';

const RegisterPage: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, isLoading, router]);

  // Show loading state while checking auth status
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600 dark:border-primary-400"></div>
      </div>
    );
  }

  // Don't render anything if already authenticated (will be redirected by useEffect)
  if (isAuthenticated) {
    return null;
  }

  return (
    <div
      className="min-h-screen flex flex-col justify-center py-12 relative overflow-hidden"
      style={{
        backgroundImage: 'url(https://r.jina.ai/i/4477c77f0a67451480f7f32997184281)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Backdrop blur and dark tint overlay */}
      <div className="absolute inset-0 backdrop-blur-sm bg-slate-950/60"></div>

      {/* Theme Toggle positioned in top-right corner */}
      <div className="absolute top-4 right-4 z-10">
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md px-4 relative z-10">
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/50 rounded-3xl py-8 px-6">
          <h2 className="mt-6 text-center text-3xl font-bold text-slate-50">
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-slate-300">
            Or{' '}
            <Link href="/login" className="font-medium text-cyan-500 hover:text-cyan-400 transition-colors">
              sign in to your existing account
            </Link>
          </p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 relative z-10">
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800/50 rounded-3xl py-8 px-4 sm:px-10">
          <RegisterForm
            onSuccess={() => router.push('/login')}
            onError={(error) => console.error('Registration error:', error)}
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;