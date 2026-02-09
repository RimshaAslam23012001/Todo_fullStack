'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { FloatingInput } from '@/components/ui/floating-input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

// Zod validation schema
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onSuccess, onError }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setError(null);

    try {
      // API base with fallback (env undefined hone pe localhost)
      const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
      const loginUrl = `${API_BASE}/api/auth/login`;  // ← yahan /api/auth/login add kiya

      console.log('Sending login to:', loginUrl);
      console.log('Payload:', { email: data.email.trim(), password: data.password.trim() });

      const response = await fetch(loginUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email.trim(),
          password: data.password.trim(),
        }),
      });

      if (!response.ok) {
        let errorDetail = 'Login failed';
        try {
          const errorData = await response.json();
          errorDetail = errorData.detail || `Status ${response.status}`;
        } catch {
          errorDetail = `Status ${response.status} - ${response.statusText}`;
        }

        setError(errorDetail);
        if (onError) onError(errorDetail);
        return;
      }

      const result = await response.json();

      console.log('Login response:', result);

      // Token aur user info save karo
      if (result.token) {
        localStorage.setItem('authToken', result.token);
        console.log('Token saved:', result.token);
      }
      if (result.user?.id) {
        localStorage.setItem('userId', String(result.user.id));
        console.log('UserId saved:', result.user.id);
      }
      if (result.user?.email) {
        localStorage.setItem('userEmail', result.user.email);
        console.log('Email saved:', result.user.email);
      }

      console.log('LocalStorage after login:', {
        token: localStorage.getItem('authToken'),
        userId: localStorage.getItem('userId'),
        email: localStorage.getItem('userEmail')
      });

      if (onSuccess) {
        console.log('Calling onSuccess callback');
        onSuccess();
      } else {
        console.log('Redirecting to dashboard');
        router.push('/dashboard');
      }
    } catch (err: any) {
      console.error('Login fetch error:', err);

      const errorMessage =
        err.name === 'TypeError'
          ? 'Cannot connect to server. Is backend running on http://localhost:8000?'
          : err.message || 'An unexpected error occurred during login';

      setError(errorMessage);
      if (onError) onError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto deep-sea-card rounded-3xl">
      <div className="p-6">
        <div className="text-center mb-6">
          <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Login
          </h3>
          <p className="text-slate-300 mt-2">
            Enter your credentials to access your account
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6">
            {error && (
              <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <FloatingInput
              id="email"
              type="email"
              placeholder="name@example.com"
              label="Email"
              {...register('email')}
              disabled={isLoading}
              error={errors.email?.message}
              className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-xl p-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            />

            <FloatingInput
              id="password"
              type="password"
              placeholder="••••••••"
              label="Password"
              {...register('password')}
              disabled={isLoading}
              error={errors.password?.message}
              className="bg-slate-900/60 backdrop-blur-xl border border-slate-700 rounded-xl p-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            />
          </div>

          <div className="mt-8 flex flex-col space-y-4">
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 text-lg font-bold bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>

            <p className="text-center text-sm text-slate-300">
              Don't have an account?{' '}
              <a href="/register" className="font-semibold text-cyan-400 hover:text-cyan-300 underline">
                Sign up
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;