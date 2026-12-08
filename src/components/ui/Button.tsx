import React from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-400 disabled:pointer-events-none disabled:opacity-50 rounded-xl active:scale-[0.98]';

  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-accent-gradient text-white border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-10px_rgba(59,130,246,0.65)] hover:brightness-110 hover:-translate-y-0.5',
    secondary:
      'bg-slate-900/10 text-slate-900 hover:bg-slate-900/15 dark:bg-white/[0.08] dark:text-white dark:hover:bg-white/[0.13] border border-slate-900/10 dark:border-white/15 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]',
    outline:
      'border border-slate-300 text-slate-800 hover:border-electric-500 hover:text-electric-600 dark:border-white/15 dark:text-slate-100 dark:hover:border-neon-400 dark:hover:text-neon-400 bg-transparent',
    ghost:
      'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-white/[0.07]',
    danger:
      'bg-rose-600 text-white hover:bg-rose-500 border border-rose-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]',
  };

  const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-xs min-h-[34px]',
    md: 'px-4 py-2.5 text-sm min-h-[40px]',
    lg: 'px-6 py-3 text-base min-h-[48px]',
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {isLoading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
};
