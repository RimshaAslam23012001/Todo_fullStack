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
const registerSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const RegisterForm: React.FC<RegisterFormProps> = ({ onSuccess, onError }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    setError(null);

    try {
      // API base URL with fallback
      const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';
      const registerUrl = `${API_BASE}/api/auth/register`;

      console.log('Sending registration to:', registerUrl);
      console.log('Payload:', { email: data.email.trim(), password: data.password.trim() });

      const response = await fetch(registerUrl, {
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
        let errorDetail = 'Registration failed';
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

      // Token and user info save if returned
      if (result.token) {
        localStorage.setItem('authToken', result.token);
      }
      if (result.user?.id) {
        localStorage.setItem('userId', result.user.id);
      }
      if (result.user?.email) {
        localStorage.setItem('userEmail', result.user.email);
      }

      if (onSuccess) {
        onSuccess();
      } else {
        router.push('/login');
      }
    } catch (err: any) {
      console.error('Registration fetch error:', err);

      const errorMessage =
        err.name === 'TypeError'
          ? 'Cannot connect to server. Is backend running on http://localhost:8000?'
          : err.message || 'An unexpected error occurred';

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
            Register
          </h3>
          <p className="text-slate-300 mt-2">
            Create an account to get started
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
              {isLoading ? 'Creating account...' : 'Create Account'}
            </Button>

            <p className="text-center text-sm text-slate-300">
              Already have an account?{' '}
              <a href="/login" className="font-semibold text-cyan-400 hover:text-cyan-300 underline">
                Sign in
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;