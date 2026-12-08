import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Github, ExternalLink, PlusCircle, Bookmark } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { EmptyState } from '@/components/ui/StateViews';
import { MotionTabs } from '@/components/ui/MotionTabs';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { cn } from '@/utils/cn';
import type { ProjectCategory } from '@/types';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Web Development',
  'App Development',
  'Robotics',
  'Data Science',
  'Cybersecurity',
  'Open Source',
];

export const ProjectsPage: React.FC = () => {
  const { projects, currentUser, bookmarkedProjectIds, toggleProjectBookmark } = useEcosystem();
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  // Public Showcase strictly displays Approved/Published projects only
  const publicProjects = projects.filter(
    (p) => p.status === 'Published' || p.status === 'Approved'
  );

  const filtered = publicProjects.filter((p) => {
    if (savedOnly && !bookmarkedProjectIds.includes(p.id)) return false;
    if (category !== 'All' && p.category !== category) return false;
    if (
      query &&
      !p.title.toLowerCase().includes(query.toLowerCase()) &&
      !p.shortDescription.toLowerCase().includes(query.toLowerCase()) &&
      !p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone="emerald" className="mb-3">
            Peer-Reviewed Student Portfolio
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
            Project Showcase
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Explore approved and published builds engineered across our 9 guilds. Only admin-approved
            submissions appear here.
          </p>
        </div>

        <Link to={currentUser ? '/dashboard/student?tab=submit-project' : '/login'}>
          <Button variant="primary">
            <PlusCircle className="h-4 w-4" />
            Submit a Project
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-3 rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-navy-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, technologies, or problems..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-electric-500 focus:outline-none dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
          </div>
          <Button
            variant={savedOnly ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSavedOnly((s) => !s)}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Saved Vault ({bookmarkedProjectIds.length})
          </Button>
        </div>

        <MotionTabs
          options={CATEGORIES}
          value={category}
          onChange={setCategory}
          layoutId="projects-category-pill"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No published projects match this filter"
          description="Try selecting another domain category or submit a new project via the Student Dashboard."
          actionLabel="Show All Projects"
          onAction={() => {
            setCategory('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((prj) => (
            <SpotlightCard as="article" key={prj.id} className="group flex flex-col overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <SmartImage
                  src={prj.thumbnail}
                  alt={prj.title}
                  fallbackLabel={prj.title}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 flex gap-2">
                  <Badge tone="blue">{prj.category}</Badge>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {prj.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {prj.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {prj.techStack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-white/5 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Team: {prj.developers.map((d) => d.name).join(', ')}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                  <Link to={`/projects/${prj.slug}`}>
                    <Button variant="primary" size="sm">
                      View Case Study
                    </Button>
                  </Link>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleProjectBookmark(prj.id)}
                      aria-label={
                        bookmarkedProjectIds.includes(prj.id)
                          ? `Remove ${prj.title} from vault`
                          : `Save ${prj.title} to vault`
                      }
                      title="Save to Project Vault"
                      className={cn(
                        'rounded-lg border p-2 transition',
                        bookmarkedProjectIds.includes(prj.id)
                          ? 'border-electric-500 bg-electric-500/15 text-electric-600 dark:text-neon-400'
                          : 'border-slate-200 text-slate-600 hover:border-electric-500 dark:border-white/10 dark:text-slate-300'
                      )}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={bookmarkedProjectIds.includes(prj.id) ? 'currentColor' : 'none'}
                      />
                    </button>
                    <a
                      href={prj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub repository"
                      className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-electric-500 dark:border-white/10 dark:text-slate-300"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                    {prj.liveDemoUrl && (
                      <a
                        href={prj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Live demo"
                        className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:border-electric-500 dark:border-white/10 dark:text-slate-300"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}
    </div>
  );
};
