import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Search } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const NotFoundPage: React.FC = () => (
  <div className="mx-auto flex min-h-[72vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
    <Badge tone="cyan" className="mb-4 font-mono">
      ERR_404 // ROUTE_UNRESOLVED
    </Badge>
    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-electric-500/30 bg-electric-500/10 text-electric-500 dark:text-neon-400">
      <Compass className="h-8 w-8" />
    </div>
    <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
      Coordinates Not Found
    </h1>
    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
      The requested route does not exist in the AI Developer Society ecosystem. Return home or use
      the Quick Jump command palette to navigate.
    </p>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link to="/">
        <Button variant="primary">
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Button>
      </Link>
      <Button
        variant="outline"
        onClick={() => window.dispatchEvent(new Event('ads-open-command-palette'))}
      >
        <Search className="h-4 w-4" />
        Open Quick Jump (⌘K)
      </Button>
    </div>
  </div>
);
