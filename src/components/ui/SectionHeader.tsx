import React from 'react';
import { cn } from '@/utils/cn';
import { Badge } from './Badge';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}) => (
  <div
    className={cn(
      'mb-12 max-w-3xl',
      align === 'center' ? 'mx-auto text-center' : 'text-left',
      className
    )}
  >
    {eyebrow && (
      <Badge tone="cyan" className="mb-3 uppercase tracking-widest">
        {eyebrow}
      </Badge>
    )}
    <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
        {subtitle}
      </p>
    )}
  </div>
);
