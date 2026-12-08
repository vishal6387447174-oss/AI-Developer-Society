import React from 'react';
import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';
import { Button } from './Button';

export const LoadingState: React.FC<{ label?: string }> = ({
  label = 'Loading ecosystem module...',
}) => (
  <div className="space-y-6 rounded-2xl border border-slate-200/80 bg-white/40 p-6 dark:border-white/10 dark:bg-navy-900/40">
    <div className="flex items-center gap-3">
      <Loader2 className="h-5 w-5 animate-spin text-electric-500 dark:text-neon-400" />
      <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{label}</p>
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="shimmer-surface space-y-3 rounded-2xl border border-slate-200/70 bg-slate-200/50 p-4 dark:border-white/10 dark:bg-navy-800/60"
        >
          <div className="h-28 rounded-xl bg-slate-300/60 dark:bg-white/5" />
          <div className="h-4 w-3/4 rounded-md bg-slate-300/60 dark:bg-white/10" />
          <div className="h-3 w-full rounded-md bg-slate-300/50 dark:bg-white/5" />
          <div className="h-3 w-2/3 rounded-md bg-slate-300/50 dark:bg-white/5" />
        </div>
      ))}
    </div>
  </div>
);

export const EmptyState: React.FC<{
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center dark:border-white/15 dark:bg-navy-900/40">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric-500/10 text-electric-500 dark:text-neon-400">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
    <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">{description}</p>
    {actionLabel && onAction && (
      <Button variant="secondary" size="sm" onClick={onAction} className="mt-1">
        {actionLabel}
      </Button>
    )}
  </div>
);

export const ErrorState: React.FC<{
  title?: string;
  description: string;
  onRetry?: () => void;
}> = ({ title = 'Something went wrong', description, onRetry }) => (
  <div className="flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 p-8 text-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
      <AlertTriangle className="h-6 w-6" />
    </div>
    <h3 className="font-heading text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
    <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">{description}</p>
    {onRetry && (
      <Button variant="outline" size="sm" onClick={onRetry} className="mt-1">
        Try Again
      </Button>
    )}
  </div>
);
