import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Users, FolderGit2 } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { DomainIcon } from '@/components/ui/DomainIcon';
import { EmptyState } from '@/components/ui/StateViews';

export const DomainsPage: React.FC = () => {
  const { domains } = useEcosystem();
  const [query, setQuery] = useState('');

  const filtered = domains.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.description.toLowerCase().includes(query.toLowerCase()) ||
      d.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Badge tone="cyan" className="mb-3">
            9 Specialized Engineering Guilds
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
            Technical Domains
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Choose a domain to inspect beginner-to-advanced learning roadmaps, core technologies,
            workshops, and student builds.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter domains or stack..."
            aria-label="Search technical domains"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-electric-500 focus:outline-none dark:border-white/15 dark:bg-navy-900 dark:text-white"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching domain found"
          description="Try clearing your search filter or searching for technologies like PyTorch, React, or Docker."
          actionLabel="Clear Search"
          onAction={() => setQuery('')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((domain) => (
            <article key={domain.id} className="glass-card group flex flex-col overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <SmartImage
                  src={domain.image}
                  alt={domain.name}
                  fallbackLabel={domain.name}
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-neon-400 backdrop-blur-md">
                    <DomainIcon name={domain.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-heading text-lg font-bold text-white">{domain.name}</h2>
                    <p className="text-[11px] text-slate-300">{domain.coordinatorName}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm text-slate-600 dark:text-slate-300">{domain.description}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {domain.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> {domain.memberCount}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <FolderGit2 className="h-3.5 w-3.5" /> {domain.activeProjectsCount}
                    </span>
                  </div>
                  <Link
                    to={`/domains/${domain.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-electric-600 hover:underline dark:text-neon-400"
                  >
                    Open Track <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
