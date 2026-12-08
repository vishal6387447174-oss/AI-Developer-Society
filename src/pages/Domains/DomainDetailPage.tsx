import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Calendar,
  BookOpen,
  Lightbulb,
  FolderGit2,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { DomainIcon } from '@/components/ui/DomainIcon';
import { ErrorState } from '@/components/ui/StateViews';
import { MotionTabs } from '@/components/ui/MotionTabs';
import { formatDate } from '@/utils/cn';

export const DomainDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { domains, events, projects } = useEcosystem();
  const [selectedLevel, setSelectedLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>(
    'Beginner'
  );

  const domain = domains.find((d) => d.slug === slug);

  if (!domain) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <ErrorState
          title="Domain not found"
          description="The requested technical domain page does not exist."
        />
        <div className="mt-6 text-center">
          <Link to="/domains">
            <Button variant="primary">Back to All Domains</Button>
          </Link>
        </div>
      </div>
    );
  }

  const domainWorkshops = events.filter((e) => e.domainId === domain.id);
  const relatedProjects = projects.filter(
    (p) =>
      (p.status === 'Published' || p.status === 'Approved') &&
      (p.category.toLowerCase().includes(domain.shortName.split(' ')[0].toLowerCase()) ||
        domain.name.toLowerCase().includes(p.category.toLowerCase()))
  );

  const activeRoadmap =
    domain.roadmap.find((r) => r.level === selectedLevel) ?? domain.roadmap[0];

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-navy-950 text-white dark:border-white/10">
        <div className="absolute inset-0 opacity-25">
          <SmartImage src={domain.image} alt={domain.name} className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/70" />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Link
            to="/domains"
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-neon-400 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All Technical Domains
          </Link>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-neon-400">
                  <DomainIcon name={domain.iconName} className="h-6 w-6" />
                </div>
                <Badge tone="cyan">{domain.memberCount} Active Members</Badge>
              </div>
              <h1 className="font-heading text-4xl font-bold sm:text-5xl">{domain.name}</h1>
              <p className="mt-3 text-lg text-slate-300">{domain.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">{domain.overview}</p>
            </div>

            {/* Domain Coordinator */}
            <div className="glass-panel flex items-center gap-4 rounded-2xl p-4">
              <SmartImage
                src={domain.coordinatorAvatar}
                alt={domain.coordinatorName}
                fallbackLabel={domain.coordinatorName}
                className="h-14 w-14 rounded-xl"
              />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-neon-400">
                  Domain Coordinator
                </p>
                <p className="font-heading text-sm font-bold text-white">
                  {domain.coordinatorName}
                </p>
                <p className="text-xs text-slate-300">{domain.coordinatorRole}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 pt-14 sm:px-6">
        {/* What Students Learn & Technologies */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="glass-card p-6 lg:col-span-7">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              What Students Learn
            </h2>
            <ul className="mt-4 space-y-3">
              {domain.whatYouLearn.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500 dark:text-neon-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-6 lg:col-span-5">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Core Technology Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {domain.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/recruitment">
                <Button variant="primary" className="w-full">
                  Apply to Join {domain.shortName}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Beginner / Intermediate / Advanced Roadmap */}
        <section className="glass-card p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <Badge tone="violet" className="mb-2">
                Structured Curriculum
              </Badge>
              <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                Skill Progression Roadmap
              </h2>
            </div>
            <MotionTabs
              options={['Beginner', 'Intermediate', 'Advanced'] as const}
              value={selectedLevel}
              onChange={setSelectedLevel}
              layoutId={`domain-roadmap-pill-${domain.id}`}
            />
          </div>

          {activeRoadmap && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-white/10 dark:bg-navy-950/60">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {activeRoadmap.level}: {activeRoadmap.focus}
                </h3>
                <Badge tone="cyan">{activeRoadmap.duration}</Badge>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeRoadmap.topics.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 dark:border-white/10 dark:bg-navy-900 dark:text-slate-200"
                  >
                    <span className="h-2 w-2 rounded-full bg-electric-500 dark:bg-neon-400" />
                    {topic}
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-sm text-emerald-800 dark:text-emerald-300">
                <strong>Milestone Build:</strong> {activeRoadmap.milestoneProject}
              </div>
            </div>
          )}
        </section>

        {/* Recommended Resources & Project Ideas */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="glass-card p-6">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-electric-500 dark:text-neon-400" />
              Recommended Resources
            </h2>
            <div className="mt-4 space-y-3">
              {domain.recommendedResources.map((res) => (
                <a
                  key={res.title}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5 transition hover:border-electric-500 dark:border-white/10"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {res.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{res.type}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              ))}
            </div>
          </section>

          <section className="glass-card p-6">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
              <Lightbulb className="h-5 w-5 text-amber-400" />
              Projects to Build
            </h2>
            <div className="mt-4 space-y-3">
              {domain.projectIdeas.map((idea) => (
                <div
                  key={idea.title}
                  className="rounded-xl border border-slate-200 p-3.5 dark:border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {idea.title}
                    </p>
                    <Badge tone="amber">{idea.difficulty}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {idea.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Upcoming Domain Workshops & Related Student Projects */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <section className="glass-card p-6">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
              <Calendar className="h-5 w-5 text-electric-500 dark:text-neon-400" />
              Domain Workshops & Events
            </h2>
            {domainWorkshops.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                New workshops for {domain.shortName} are scheduled monthly. Check the main Events
                calendar.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {domainWorkshops.map((evt) => (
                  <Link
                    key={evt.id}
                    to={`/events/${evt.slug}`}
                    className="block rounded-xl border border-slate-200 p-4 transition hover:border-electric-500 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {evt.title}
                      </span>
                      <Badge tone="blue">{evt.status}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {formatDate(evt.date)} · {evt.venue}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="glass-card p-6">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
              <FolderGit2 className="h-5 w-5 text-emerald-500" />
              Related Student Projects
            </h2>
            {relatedProjects.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                Explore the full Project Showcase to view student submissions across all guilds.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {relatedProjects.map((prj) => (
                  <Link
                    key={prj.id}
                    to={`/projects/${prj.slug}`}
                    className="block rounded-xl border border-slate-200 p-4 transition hover:border-electric-500 dark:border-white/10"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {prj.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {prj.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
