import React, { useState } from 'react';
import {
  Search,
  ExternalLink,
  CheckCircle2,
  Circle,
  BookOpen,
  Compass,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { CAREER_ROADMAPS } from '@/data/resources';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/StateViews';
import { cn } from '@/utils/cn';
import type { ResourceCategory } from '@/types';

const RESOURCE_CATEGORIES: ('All' | ResourceCategory)[] = [
  'All',
  'AI & Machine Learning',
  'Python',
  'C & C++',
  'Java',
  'Web Development',
  'Data Science',
  'Cloud Computing',
  'Git & GitHub',
  'UI/UX',
  'Cybersecurity',
];

export const ResourcesPage: React.FC = () => {
  const { resources, currentUser, roadmapProgress, toggleRoadmapStep, pushToast } =
    useEcosystem();

  const [category, setCategory] = useState<'All' | ResourceCategory>('All');
  const [query, setQuery] = useState('');
  const [activeRoadmapId, setActiveRoadmapId] = useState(CAREER_ROADMAPS[0].id);

  // Only display resources authorized for sharing
  const authorizedResources = resources.filter((r) => r.authorized);

  const filtered = authorizedResources.filter((r) => {
    if (category !== 'All' && r.category !== category) return false;
    if (
      query &&
      !r.title.toLowerCase().includes(query.toLowerCase()) &&
      !r.description.toLowerCase().includes(query.toLowerCase()) &&
      !r.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
    ) {
      return false;
    }
    return true;
  });

  const activeRoadmap =
    CAREER_ROADMAPS.find((rm) => rm.id === activeRoadmapId) ?? CAREER_ROADMAPS[0];
  const uid = currentUser?.id ?? 'guest';
  const completedSteps = roadmapProgress[uid] ?? [];
  const completedCount = activeRoadmap.steps.filter((s) => completedSteps.includes(s.id)).length;
  const pct = Math.round((completedCount / activeRoadmap.steps.length) * 100);

  const handleStepToggle = (stepId: string) => {
    if (!currentUser) {
      pushToast(
        'Saved locally for guest preview',
        'Sign in with a Student Demo account to sync roadmap progress to your dashboard.',
        'info'
      );
    }
    toggleRoadmapStep(stepId);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6">
      {/* Header */}
      <div>
        <Badge tone="cyan" className="mb-3">
          Resources & Learning Hub
        </Badge>
        <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
          Curated Knowledge & Interactive Roadmaps
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
          Explore authorized guides, video lectures, documentation, and interactive role roadmaps
          with live progress tracking.
        </p>
      </div>

      {/* Interactive Career Roadmaps */}
      <section className="glass-card p-6 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-electric-600 dark:text-neon-400">
              <Compass className="h-4 w-4" />
              Interactive Career Roadmaps (6 Tracks)
            </div>
            <h2 className="mt-1 font-heading text-2xl font-bold text-slate-900 dark:text-white">
              {activeRoadmap.roleTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {activeRoadmap.summary} · Est. {activeRoadmap.estimatedTime}
            </p>
          </div>

          <div className="min-w-[200px] rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-navy-950/70">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-300">Progress</span>
              <span className="font-mono text-electric-600 dark:text-neon-400">{pct}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
              <div
                className="h-full rounded-full bg-accent-gradient transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Roadmap Selector */}
        <div className="mb-6 flex flex-wrap gap-2">
          {CAREER_ROADMAPS.map((rm) => (
            <button
              key={rm.id}
              type="button"
              onClick={() => setActiveRoadmapId(rm.id)}
              className={cn(
                'rounded-xl border px-3.5 py-2 text-xs font-semibold transition',
                activeRoadmapId === rm.id
                  ? 'border-electric-500 bg-accent-gradient text-white'
                  : 'border-slate-200 text-slate-700 hover:border-electric-500 dark:border-white/10 dark:text-slate-300'
              )}
            >
              {rm.roleTitle}
            </button>
          ))}
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {activeRoadmap.steps.map((step, index) => {
            const done = completedSteps.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleStepToggle(step.id)}
                className={cn(
                  'flex items-start gap-3.5 rounded-2xl border p-4 text-left transition',
                  done
                    ? 'border-emerald-500/40 bg-emerald-500/10'
                    : 'border-slate-200 bg-white/60 hover:border-electric-500 dark:border-white/10 dark:bg-navy-950/50'
                )}
              >
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-400" />
                )}
                <div className="flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Stage 0{index + 1} · Click to {done ? 'unmark' : 'complete'}
                  </p>
                  <h3 className="mt-0.5 font-heading text-base font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {step.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-slate-200/70 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-white/10 dark:text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Resource Library */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-slate-900 dark:text-white">
            <BookOpen className="h-6 w-6 text-electric-500 dark:text-neon-400" />
            Authorized Resource Library
          </h2>
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tutorials, docs, notes..."
              aria-label="Search resources"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 dark:border-white/10 dark:bg-navy-900 dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {RESOURCE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition',
                category === cat
                  ? 'border-electric-500 bg-electric-500/15 text-electric-600 dark:text-neon-400'
                  : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-400'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No matching resources"
            description="Try selecting another topic category or clearing your search query."
            actionLabel="Reset Filters"
            onAction={() => {
              setCategory('All');
              setQuery('');
            }}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((res) => (
              <article key={res.id} className="glass-card flex flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="blue">{res.category}</Badge>
                  <Badge tone="neutral">{res.type}</Badge>
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {res.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
                  {res.description}
                </p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {res.level} · {res.duration}
                  </span>
                  <span>{res.author}</span>
                </div>
                <div className="mt-4 border-t border-slate-200 pt-3 dark:border-white/10">
                  <a
                    href={res.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
                  >
                    Open Resource <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
