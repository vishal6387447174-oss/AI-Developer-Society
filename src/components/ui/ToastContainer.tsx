import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useEcosystem();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 left-5 z-50 flex max-w-sm flex-col gap-2.5"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.variant === 'error'
            ? AlertCircle
            : toast.variant === 'info'
            ? Info
            : CheckCircle2;
        const iconColor =
          toast.variant === 'error'
            ? 'text-rose-400'
            : toast.variant === 'info'
            ? 'text-cyan-400'
            : 'text-emerald-400';

        return (
          <div
            key={toast.id}
            className="glass-panel flex items-start gap-3 rounded-xl px-4 py-3 shadow-2xl"
          >
            <Icon className={`mt-0.5 h-5 w-5 flex-shrink-0 ${iconColor}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
