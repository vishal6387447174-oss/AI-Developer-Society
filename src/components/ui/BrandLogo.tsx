import React from 'react';
import { cn } from '@/utils/cn';

interface BrandLogoProps {
  showText?: boolean;
  shortName?: string;
  societyName?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  showText = true,
  shortName = 'ADS',
  societyName = 'AI Developer Society',
  size = 'md',
  className,
}) => {
  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <div className={cn('relative flex-shrink-0', iconSize)} aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none" className="h-full w-full drop-shadow-sm">
          <defs>
            <linearGradient id="adsMarkGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgb(var(--color-accent-primary))" />
              <stop offset="50%" stopColor="rgb(var(--color-accent-secondary))" />
              <stop offset="100%" stopColor="rgb(var(--color-accent-tertiary))" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="15"
            className="fill-navy-900 dark:fill-navy-900"
          />
          <rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="15"
            stroke="url(#adsMarkGrad)"
            strokeOpacity="0.45"
            strokeWidth="1.75"
          />
          <path
            d="M32 11L50 21.5V42.5L32 53L14 42.5V21.5L32 11Z"
            stroke="url(#adsMarkGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M32 17.5L43 44H36.8L34.5 38H29.5L27.2 44H21L32 17.5Z" fill="url(#adsMarkGrad)" />
          <path d="M30.8 33H33.2L32 28.5L30.8 33Z" fill="#0B1020" />
          <circle cx="32" cy="11" r="2.7" fill="#22D3EE" />
          <circle cx="50" cy="21.5" r="2.4" fill="#3B82F6" />
          <circle cx="14" cy="42.5" r="2.4" fill="#8B5CF6" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="font-heading text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
            {societyName}
          </span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-electric-500 dark:text-neon-400">
            {shortName} · Ecosystem
          </span>
        </div>
      )}
    </div>
  );
};
