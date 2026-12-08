import React, { useState } from 'react';
import { Search, Github, Linkedin, Globe } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { EmptyState } from '@/components/ui/StateViews';
import { cn } from '@/utils/cn';
import type { TeamCategory } from '@/types';

const TEAM_CATEGORIES: ('All' | TeamCategory)[] = [
  'All',
  'Faculty Coordinator',
  'Executive Leadership',
  'AI/ML Team',
  'Web Development Team',
  'App Development Team',
  'Graphics & UI/UX Team',
  'Event Management Team',
  'Community Management Team',
];

export const TeamPage: React.FC = () => {
  const { teamMembers } = useEcosystem();
  const [category, setCategory] = useState<'All' | TeamCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = teamMembers.filter((m) => {
    if (category !== 'All' && m.category !== category) return false;
    if (
      query &&
      !m.fullName.toLowerCase().includes(query.toLowerCase()) &&
      !m.designation.toLowerCase().includes(query.toLowerCase()) &&
      !m.skills.some((s) => s.toLowerCase().includes(query.toLowerCase()))
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone="blue" className="mb-3">
            Organizational Directory (Demo Profiles)
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
            Our Team & Leadership
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Meet the faculty advisors, executive council, and domain leads steering AI Developer
            Society. All team records are editable by authorized admins.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, role, skill..."
            aria-label="Search team members"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-electric-500 focus:outline-none dark:border-white/10 dark:bg-navy-900 dark:text-white"
          />
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-1.5">
        {TEAM_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition',
              category === cat
                ? 'border-electric-500 bg-accent-gradient text-white'
                : 'border-slate-200 text-slate-600 hover:border-electric-500 dark:border-white/10 dark:text-slate-300'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching team member"
          description="Try broadening your category filter or search keywords."
          actionLabel="Reset Directory Filters"
          onAction={() => {
            setCategory('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <article key={member.id} className="glass-card flex flex-col p-6">
              <div className="flex items-start gap-4">
                <SmartImage
                  src={member.avatar}
                  alt={member.fullName}
                  fallbackLabel={member.fullName}
                  className="h-16 w-16 rounded-2xl border border-white/15"
                />
                <div className="min-w-0 flex-1">
                  <Badge tone="cyan" className="mb-1.5 text-[10px]">
                    {member.category}
                  </Badge>
                  <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {member.fullName}
                  </h2>
                  <p className="text-xs font-semibold text-electric-600 dark:text-neon-400">
                    {member.designation}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {member.department}
                    {member.year ? ` · ${member.year}` : ''}
                  </p>
                </div>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {member.bio}
              </p>

              <div className="mt-4">
                <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Skills & Interests
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[...member.skills, ...member.interests].slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:bg-white/5 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 hover:border-electric-500 dark:border-white/10 dark:text-slate-300"
                  >
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                )}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 hover:border-electric-500 dark:border-white/10 dark:text-slate-300"
                  >
                    <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                  </a>
                )}
                {member.portfolio && (
                  <a
                    href={member.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 hover:border-electric-500 dark:border-white/10 dark:text-slate-300"
                  >
                    <Globe className="h-3.5 w-3.5" /> Portfolio
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
