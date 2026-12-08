import React from 'react';
import { cn } from '@/utils/cn';

type BadgeTone = 'blue' | 'cyan' | 'violet' | 'emerald' | 'amber' | 'rose' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONES: Record<BadgeTone, string> = {
  blue: 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/25',
  cyan: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/25',
  violet: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/25',
  emerald: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
  amber: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/25',
  rose: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25',
  neutral: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20',
};

export const Badge: React.FC<BadgeProps> = ({ children, tone = 'blue', className }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide',
      TONES[tone],
      className
    )}
  >
    {children}
  </span>
);
