'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean; // If true, requires authentication; if false, redirects away if authenticated
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children, requireAuth = true }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    // If we're still loading auth status, don't render anything yet
    if (isLoading) {
      return;
    }

    // If authentication is required but user is not authenticated
    if (requireAuth && !isAuthenticated) {
      router.push('/login');
      setChecked(true);
      return;
    }

    // If authentication is NOT required but user IS authenticated (e.g., login/register pages)
    if (!requireAuth && isAuthenticated) {
      router.push('/dashboard');
      setChecked(true);
      return;
    }

    // Auth check passed
    setChecked(true);
  }, [isAuthenticated, isLoading, requireAuth, router]);

  // Show consistent loading state while checking auth status
  if (!checked) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  // If auth check passed, render children
  return <>{children}</>;
};

export default AuthGuard;