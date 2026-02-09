import React from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  disabled,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900';

  const variantClasses = {
    primary: 'cyber-button bg-gradient-to-r from-cyber-cyan/20 to-cyber-purple/20 backdrop-blur-md border border-cyber-cyan/40 text-white shadow-cyber hover:shadow-cyber-intense rounded-xl hover:scale-105 active:scale-95 animate-glow-pulse transition-all duration-200',
    secondary: 'cyber-button bg-gradient-to-r from-cyber-purple/20 to-cyber-pink/20 backdrop-blur-md border border-cyber-purple/40 text-white shadow-cyber-magenta hover:shadow-cyber-intense rounded-xl hover:scale-105 active:scale-95 transition-all duration-200',
    ghost: 'bg-transparent text-cyber-cyan/80 dark:text-cyber-cyan/90 border border-cyber-cyan/20 hover:bg-cyber-cyan/10 hover:border-cyber-cyan/40 hover:text-cyber-cyan/100 hover:shadow-cyber hover:scale-105 active:scale-95 transition-all duration-200',
    destructive: 'cyber-button bg-gradient-to-r from-red-500/20 to-red-600/20 backdrop-blur-md border border-red-500/30 text-white shadow-cyber hover:shadow-cyber-intense rounded-xl hover:scale-105 active:scale-95 transition-all duration-200'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  const disabledClasses = disabled || loading
    ? 'opacity-60 cursor-not-allowed'
    : 'cursor-pointer';

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        disabledClasses,
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </>
      ) : children}
    </button>
  );
};

export { Button };