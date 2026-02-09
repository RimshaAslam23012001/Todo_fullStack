'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  email: string;
  created_at: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (email: string, password: string) => Promise<void>;
}

export const useAuth = (): AuthContextType => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();

  const logout = useCallback(() => {
    localStorage.clear();
    setUser(null);
    setIsAuthenticated(false);
    router.replace('/login');
  }, [router]);

  const checkAuthStatus = useCallback(() => {
    try {
      const token = localStorage.getItem('authToken');
      const savedUserId = localStorage.getItem('userId');

      if (!token || !savedUserId) {
        setIsAuthenticated(false);
        setIsLoading(false);
        return;
      }

      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const payload = JSON.parse(window.atob(base64));

      const currentTime = Math.floor(Date.now() / 1000);
      if (payload.exp && payload.exp < currentTime) {
        logout();
        return;
      }

      setUser({
        id: savedUserId,
        email: payload.email || payload.sub || 'unknown@email.com',
        created_at: payload.iat ? new Date(payload.iat * 1000).toISOString() : new Date().toISOString(),
      });

      setIsAuthenticated(true);
    } catch (error) {
      console.error('Auth validation failed:', error);
      logout();
    } finally {
      setIsLoading(false);
    }
  }, [logout]);

  // Sirf ek baar chalao (loop ruk jayega)
  useEffect(() => {
    checkAuthStatus();
  }, []); // ← yeh empty rakho

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Login failed');
      }

      const data = await res.json();
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userId', data.user.id);

      setUser({ id: data.user.id, email: data.user.email, created_at: data.user.created_at });
      setIsAuthenticated(true);
      router.push('/dashboard');
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Registration failed');
      }

      const data = await res.json();
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('userId', data.user.id);

      setUser({ id: data.user.id, email: data.user.email, created_at: data.user.created_at });
      setIsAuthenticated(true);
      router.push('/dashboard');
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    register,
  };
};

export default useAuth;