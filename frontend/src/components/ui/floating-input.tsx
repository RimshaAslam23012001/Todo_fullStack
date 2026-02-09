import React from 'react';
import { cn } from '@/lib/utils';

type BaseProps = {
  label: string;
  error?: string;
  className?: string;
};

type InputProps = BaseProps & {
  as?: 'input';
  rows?: never;
} & React.InputHTMLAttributes<HTMLInputElement>;

type TextareaProps = BaseProps & {
  as: 'textarea';
  rows?: number;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

type FloatingInputProps = InputProps | TextareaProps;

const FloatingInput: React.FC<FloatingInputProps> = ({
  className,
  label,
  error,
  as = 'input',
  rows = 3,
  ...props
}) => {
  const baseClassName = cn(
    'w-full rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 transition-all duration-200',
    'placeholder:text-slate-400',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    error ? 'border-rose-500/70 focus:ring-rose-500/30 focus:border-rose-500/50' : '',
    as === 'textarea' ? 'resize-none' : '',
    className
  );

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-300 mb-2">
        {label}
      </label>
      {as === 'textarea' ? (
        <textarea
          className={baseClassName}
          rows={rows}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={baseClassName}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <p className="mt-1 text-sm text-rose-500">{error}</p>
      )}
    </div>
  );
};

export { FloatingInput };