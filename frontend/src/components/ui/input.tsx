import React from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input: React.FC<InputProps> = ({
  className,
  type = 'text',
  label,
  error,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-1">
          {label}
        </label>
      )}
      <input
        type={type}
        className={cn(
          'w-full px-4 py-3 bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm border border-cyber-cyan/30 rounded-xl text-cyber-cyan/90 placeholder:text-cyber-cyan/50',
          'focus:outline-none focus:ring-2 focus:ring-cyber-cyan/50 focus:border-cyber-cyan/50 shadow-cyber',
          'transition-colors duration-200',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error ? 'border-rose-500/70 focus:ring-rose-500/30 focus:border-rose-500/50' : '',
          className
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-rose-500">{error}</p>
      )}
    </div>
  );
};

export { Input };