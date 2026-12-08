import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  MapPin,
  ExternalLink,
  Github,
  CheckCircle2,
  Linkedin,
  Bookmark,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';

const NeuralCanvas3D = lazy(() =>
  import('@/components/Hero/NeuralCanvas3D').then((m) => ({ default: m.NeuralCanvas3D }))
);
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { DomainIcon } from '@/components/ui/DomainIcon';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { cn } from '@/utils/cn';
import type { HomeSectionId } from '@/types';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const {
    websiteConfig,
    effectiveAnimationsEnabled,
    effectiveParticlesEnabled,
    domains,
    events,
    projects,
    teamMembers,
    gallery,
    testimonials,
    registerForEvent,
    eventRegistrations,
    currentUser,
    bookmarkedProjectIds,
    toggleProjectBookmark,
  } = useEcosystem();

  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);

  useEffect(() => {
    if (!effectiveAnimationsEnabled || !websiteConfig.animations.scrollEffectsEnabled) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [effectiveAnimationsEnabled, websiteConfig.animations.scrollEffectsEnabled]);

  const featuredEvents = events
    .filter((e) => e.status !== 'Past' && e.status !== 'Archived')
    .slice(0, 4);
  const featuredProjects = projects
    .filter((p) => (p.status === 'Published' || p.status === 'Approved') && p.featured)
    .slice(0, 4);
  const featuredTeam = teamMembers.filter((t) => t.featuredOnHome).slice(0, 6);
  const selectedDomain = domains[activeDomainIdx] ?? domains[0];

  const isRegistered = (eventId: string) => {
    const email = currentUser?.email ?? 'guest@ads.demo';
    return eventRegistrations.some(
      (r) => r.eventId === eventId && r.userEmail === email && r.status !== 'Cancelled'
    );
  };

  const renderSection = (section: (typeof websiteConfig.homepageSections)[number]) => {
    if (!section.visible) return null;

    const handlers: Record<HomeSectionId, () => React.ReactNode> = {
      stats: () => (
        <section
          key="stats"
          className="gsap-reveal border-y border-slate-200/80 bg-slate-50/50 dark:border-white/[0.08] dark:bg-white/[0.015]"
        >
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                01 // {section.title}
              </p>
              <Badge tone="amber">Demo Statistics · Editable in Studio</Badge>
            </div>

            <div className="grid grid-cols-2 divide-y divide-slate-200/70 dark:divide-white/[0.08] md:grid-cols-5 md:divide-x md:divide-y-0">
              {[
                { label: 'Active Members', value: websiteConfig.stats.activeMembers, suffix: '+' },
                { label: 'Projects Built', value: websiteConfig.stats.projectsBuilt, suffix: '+' },
                { label: 'Events Organized', value: websiteConfig.stats.eventsOrganized, suffix: '+' },
                { label: 'Technical Guilds', value: websiteConfig.stats.technicalDomains, suffix: '' },
                {
                  label: 'Hackathon Builders',
                  value: websiteConfig.stats.hackathonParticipation,
                  suffix: '+',
                },
              ].map((stat, idx) => (
                <div
                  key={stat.label}
                  className={cn('py-4 md:py-2', idx > 0 ? 'md:pl-8' : '', 'md:pr-6')}
                >
                  <div className="font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ),

      about: () => (
        <section key="about" className="gsap-reveal py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                  02 // About {websiteConfig.shortName}
                </p>
                <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {section.title}
                </h2>
                <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {websiteConfig.aboutContent.story}
                </p>

                <div className="grid grid-cols-1 gap-6 border-y border-slate-200 py-6 dark:border-white/[0.08] sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                      Mission
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {websiteConfig.aboutContent.mission}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-slate-900 dark:text-white">
                      Vision
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {websiteConfig.aboutContent.vision}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {websiteConfig.aboutContent.objectives.slice(0, 3).map((obj, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500 dark:text-neon-400" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link to="/about">
                    <Button variant="primary">
                      Read Our Story
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/recruitment">
                    <Button variant="outline">Explore Opportunities</Button>
                  </Link>
                </div>
              </div>

              <div className="relative lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10">
                  <SmartImage
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                    alt="Students collaborating in AI Developer Society innovation lab"
                    fallbackLabel="ADS Innovation Lab"
                    className="h-[400px] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono uppercase tracking-wider">
                    Faculty Mentor · {websiteConfig.facultyAdvisorName}
                  </span>
                  <Link
                    to="/team"
                    className="font-medium text-electric-600 hover:underline dark:text-neon-400"
                  >
                    View Leadership →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ),

      domains: () => (
        <section
          key="domains"
          className="gsap-reveal border-y border-slate-200/80 bg-slate-50/60 py-24 dark:border-white/[0.08] dark:bg-white/[0.015]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                  03 // Technical Guilds
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                  {section.subtitle}
                </p>
              </div>
              <Link to="/domains">
                <Button variant="outline" size="sm">
                  All 9 Guilds <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Interactive Split-Screen Guild Explorer (eliminates 9-card repetition) */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 bg-white/70 dark:divide-white/[0.07] dark:border-white/[0.08] dark:bg-[#0B0E17]/70 lg:col-span-5">
                {domains.map((dom, idx) => {
                  const active = idx === activeDomainIdx;
                  return (
                    <button
                      key={dom.id}
                      type="button"
                      onMouseEnter={() => setActiveDomainIdx(idx)}
                      onClick={() => setActiveDomainIdx(idx)}
                      className={cn(
                        'flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors',
                        active
                          ? 'bg-electric-500/10 text-electric-700 dark:bg-white/[0.06] dark:text-white'
                          : 'text-slate-600 hover:bg-slate-100/60 dark:text-slate-400 dark:hover:bg-white/[0.03]'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'font-mono text-xs',
                            active ? 'text-electric-600 dark:text-neon-400' : 'opacity-50'
                          )}
                        >
                          0{idx + 1}
                        </span>
                        <span className="font-heading text-sm font-semibold">{dom.name}</span>
                      </div>
                      <span className="font-mono text-[11px] opacity-60">
                        {dom.memberCount} devs
                      </span>
                    </button>
                  );
                })}
              </div>

              {selectedDomain && (
                <div className="lg:col-span-7">
                  <SpotlightCard className="h-full p-6 sm:p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedDomain.id}
                        initial={effectiveAnimationsEnabled ? { opacity: 0, y: 6 } : false}
                        animate={{ opacity: 1, y: 0 }}
                        exit={effectiveAnimationsEnabled ? { opacity: 0, y: -6 } : undefined}
                        transition={{ duration: 0.18 }}
                        className="flex h-full flex-col justify-between gap-6"
                      >
                        <div>
                          <div className="relative mb-6 h-44 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                            <SmartImage
                              src={selectedDomain.image}
                              alt={selectedDomain.name}
                              fallbackLabel={selectedDomain.name}
                              className="h-full w-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#05060A]/90 via-[#05060A]/25 to-transparent" />
                            <div className="absolute bottom-3 left-4 flex items-center gap-2.5 text-white">
                              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur-md text-neon-400">
                                <DomainIcon name={selectedDomain.iconName} className="h-5 w-5" />
                              </div>
                              <div>
                                <h3 className="font-heading text-lg font-bold">
                                  {selectedDomain.name}
                                </h3>
                                <p className="text-[11px] text-slate-300">
                                  Lead: {selectedDomain.coordinatorName}
                                </p>
                              </div>
                            </div>
                          </div>

                          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {selectedDomain.overview}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {selectedDomain.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              3-Stage Roadmap:
                            </span>{' '}
                            Beginner → Intermediate → Advanced ({selectedDomain.activeProjectsCount}{' '}
                            active builds)
                          </div>
                          <Link to={`/domains/${selectedDomain.slug}`}>
                            <Button variant="primary" size="sm">
                              Explore Domain
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                          </Link>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </SpotlightCard>
                </div>
              )}
            </div>
          </div>
        </section>
      ),

      events: () => (
        <section key="events" className="gsap-reveal py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                  04 // Events & Hackathons
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  {section.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                  {section.subtitle}
                </p>
              </div>
              <Link to="/events">
                <Button variant="outline" size="sm">
                  Full Calendar & Events <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Clean Architectural Schedule Rows */}
            <div className="divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/60 dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#0B0E17]/60">
              {featuredEvents.map((evt) => {
                const registered = isRegistered(evt.id);
                const dateObj = new Date(evt.date);
                const monthShort = dateObj.toLocaleDateString('en-US', { month: 'short' });
                const dayNum = dateObj.getDate();

                return (
                  <article
                    key={evt.id}
                    className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50/80 dark:hover:bg-white/[0.025] lg:flex-row lg:items-center"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 flex-shrink-0 flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-100/70 dark:border-white/10 dark:bg-white/[0.04]">
                        <span className="font-mono text-[10px] uppercase text-electric-600 dark:text-neon-400">
                          {monthShort}
                        </span>
                        <span className="font-heading text-lg font-bold leading-none text-slate-900 dark:text-white">
                          {dayNum}
                        </span>
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="cyan">{evt.category}</Badge>
                          <Badge tone={evt.status === 'Ongoing' ? 'emerald' : 'blue'}>
                            {evt.status}
                          </Badge>
                          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {evt.mode}
                          </span>
                        </div>
                        <Link
                          to={`/events/${evt.slug}`}
                          className="mt-1.5 block font-heading text-lg font-bold text-slate-900 hover:text-electric-600 dark:text-white dark:hover:text-neon-400"
                        >
                          {evt.title}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" /> {evt.time}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5" /> {evt.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {evt.registeredCount}/{evt.capacity} seats
                      </span>
                      <div className="flex items-center gap-2">
                        <Link to={`/events/${evt.slug}`}>
                          <Button variant="ghost" size="sm">
                            Details
                          </Button>
                        </Link>
                        <Button
                          variant={registered ? 'secondary' : 'primary'}
                          size="sm"
                          disabled={!evt.registrationOpen}
                          onClick={() => registerForEvent(evt.id)}
                        >
                          {registered ? 'Registered ✓' : 'Register'}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ),

      projects: () => {
        const [heroProject, ...restProjects] = featuredProjects;
        return (
          <section
            key="projects"
            className="gsap-reveal border-y border-slate-200/80 bg-slate-50/60 py-24 dark:border-white/[0.08] dark:bg-white/[0.015]"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                    05 // Selected Engineering Builds
                  </p>
                  <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                    {section.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:text-base">
                    {section.subtitle}
                  </p>
                </div>
                <Link to="/projects">
                  <Button variant="outline" size="sm">
                    Explore All Projects <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {/* Asymmetric Bento Grid Showcase */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {heroProject && (
                  <SpotlightCard
                    as="article"
                    className="group flex flex-col overflow-hidden lg:col-span-7"
                  >
                    <div className="relative h-64 overflow-hidden sm:h-72">
                      <SmartImage
                        src={heroProject.thumbnail}
                        alt={heroProject.title}
                        fallbackLabel={heroProject.category}
                        className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#05060A]/90 via-transparent to-transparent" />
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <Badge tone="cyan">Flagship Build</Badge>
                        <Badge tone="blue">{heroProject.category}</Badge>
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                            {heroProject.title}
                          </h3>
                          <span className="font-mono text-xs text-slate-500">
                            ★ {heroProject.stars}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {heroProject.overview}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {heroProject.techStack.map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:bg-white/[0.06] dark:text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-white/[0.08]">
                        <div className="flex items-center gap-2">
                          <Link to={`/projects/${heroProject.slug}`}>
                            <Button variant="primary" size="sm">
                              Read Case Study
                            </Button>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleProjectBookmark(heroProject.id)}
                            aria-label="Save flagship project to vault"
                            className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:border-electric-500 dark:border-white/10 dark:text-slate-300"
                          >
                            <Bookmark
                              className="h-4 w-4"
                              fill={
                                bookmarkedProjectIds.includes(heroProject.id)
                                  ? 'currentColor'
                                  : 'none'
                              }
                            />
                          </button>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <a
                            href={heroProject.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-slate-600 hover:text-electric-600 dark:text-slate-300"
                          >
                            <Github className="h-4 w-4" /> GitHub
                          </a>
                          {heroProject.liveDemoUrl && (
                            <a
                              href={heroProject.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-slate-600 hover:text-electric-600 dark:text-slate-300"
                            >
                              <ExternalLink className="h-4 w-4" /> Demo
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                )}

                <div className="flex flex-col gap-5 lg:col-span-5">
                  {restProjects.map((prj) => (
                    <SpotlightCard as="article" key={prj.id} className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <Badge tone="blue">{prj.category}</Badge>
                          <button
                            type="button"
                            onClick={() => toggleProjectBookmark(prj.id)}
                            aria-label={`Bookmark ${prj.title}`}
                            className="text-slate-400 hover:text-neon-400"
                          >
                            <Bookmark
                              className="h-4 w-4"
                              fill={
                                bookmarkedProjectIds.includes(prj.id) ? 'currentColor' : 'none'
                              }
                            />
                          </button>
                        </div>
                        <h3 className="mt-2.5 font-heading text-lg font-bold text-slate-900 dark:text-white">
                          {prj.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {prj.shortDescription}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 dark:border-white/[0.08]">
                        <span className="font-mono text-[11px] text-slate-500">
                          {prj.techStack.slice(0, 3).join(' · ')}
                        </span>
                        <Link
                          to={`/projects/${prj.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
                        >
                          Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );
      },

      team: () => (
        <section key="team" className="gsap-reveal py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                  06 // Leadership & Mentors
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  {section.title}
                </h2>
              </div>
              <Link to="/team">
                <Button variant="outline" size="sm">
                  Full Directory <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredTeam.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/60 p-4 transition hover:border-electric-500/40 dark:border-white/[0.08] dark:bg-white/[0.02]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <SmartImage
                      src={member.avatar}
                      alt={member.fullName}
                      fallbackLabel={member.fullName}
                      className="h-14 w-14 flex-shrink-0 rounded-xl border border-white/10"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {member.fullName}
                      </h3>
                      <p className="truncate text-xs font-medium text-electric-600 dark:text-neon-400">
                        {member.designation}
                      </p>
                      <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {member.department}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 gap-1">
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.fullName} GitHub`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${member.fullName} LinkedIn`}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ),

      gallery: () => (
        <section
          key="gallery"
          className="gsap-reveal border-y border-slate-200/80 bg-slate-50/60 py-24 dark:border-white/[0.08] dark:bg-white/[0.015]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                  07 // Campus Labs & Demo Days
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  {section.title}
                </h2>
              </div>
              <Link to="/gallery">
                <Button variant="outline" size="sm">
                  Open Gallery
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {gallery.slice(0, 5).map((item, idx) => (
                <Link
                  key={item.id}
                  to="/gallery"
                  className={cn(
                    'group relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10',
                    idx === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  )}
                >
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackLabel={item.category}
                    className={cn(
                      'w-full object-cover transition-transform duration-500 group-hover:scale-105',
                      idx === 0 ? 'h-72 md:h-full' : 'h-48'
                    )}
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#05060A]/90 via-transparent to-transparent p-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-neon-400">
                      {item.category}
                    </span>
                    <h3 className="mt-0.5 font-heading text-sm font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ),

      testimonials: () => (
        <section key="testimonials" className="gsap-reveal py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-600 dark:text-neon-400">
                  08 // Community Voices (Demo)
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  {section.title}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {testimonials.map((t) => (
                <article
                  key={t.id}
                  className="flex flex-col justify-between border-t border-slate-200 pt-6 dark:border-white/10"
                >
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <SmartImage
                      src={t.avatar}
                      alt={t.name}
                      fallbackLabel={t.name}
                      className="h-10 w-10 rounded-full"
                    />
                    <div>
                      <p className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t.role} · {t.achievement}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ),

      cta: () => (
        <section key="cta" className="gsap-reveal pb-24 pt-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-[#0B1020] via-[#090D18] to-[#05060A] px-6 py-16 text-center text-white dark:border-white/10 sm:px-14">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 25% 15%, rgba(var(--color-accent-primary), 0.32), transparent 45%), radial-gradient(circle at 75% 85%, rgba(var(--color-accent-secondary), 0.25), transparent 45%)',
                }}
              />
              <div className="relative z-10 mx-auto max-w-3xl">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-neon-400">
                  Spring Cohort 2027 Applications Open
                </p>
                <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                  {section.title}
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
                  {section.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Button size="lg" variant="primary" onClick={() => navigate('/recruitment')}>
                    Become a Member
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/20 text-white hover:border-neon-400 hover:text-neon-400"
                    onClick={() => navigate('/domains')}
                  >
                    Explore Opportunities
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      ),
    };

    return handlers[section.id]?.();
  };

  return (
    <div ref={pageRef}>
      {/* 5.1 SPATIAL BORDERLESS HERO */}
      <section className="relative overflow-hidden dot-matrix pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[520px] -translate-x-1/2 rounded-full bg-electric-500/15 blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-[380px] w-[420px] rounded-full bg-neon-400/10 blur-[140px]"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <motion.div
            initial={effectiveAnimationsEnabled ? { opacity: 0, y: 18 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white/70 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-700 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-neon-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-400" />
              {websiteConfig.hero.statusBadge}
            </div>

            <h1 className="font-heading text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-slate-900 dark:text-white sm:text-6xl lg:text-[4.25rem]">
              {websiteConfig.hero.heading.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="text-gradient">
                {websiteConfig.hero.heading.split(' ').slice(-1)}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {websiteConfig.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/about">
                <Button variant="primary" size="lg">
                  {websiteConfig.hero.primaryCtaText}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/recruitment">
                <Button variant="secondary" size="lg">
                  {websiteConfig.hero.secondaryCtaText}
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="ghost" size="lg">
                  {websiteConfig.hero.tertiaryCtaText}
                </Button>
              </Link>
            </div>

            {/* Clean Inline Telemetry Row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-5 font-mono text-[11px] text-slate-500 dark:border-white/[0.08] dark:text-slate-400">
              <span>{websiteConfig.tagline}</span>
              <span>·</span>
              <Link
                to="/events/neuralhack-2026"
                className="text-electric-600 hover:underline dark:text-neon-400"
              >
                NeuralHack · Dec 19 ↗
              </Link>
              <span>·</span>
              <span>⌘K Quick Jump</span>
            </div>
          </motion.div>

          {/* Borderless Floating 3D Core */}
          <motion.div
            initial={effectiveAnimationsEnabled ? { opacity: 0, scale: 0.96 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-10 rounded-full bg-gradient-to-tr from-electric-500/20 via-neon-400/15 to-violet-500/20 blur-3xl"
            />
            <div className="relative rounded-3xl bg-gradient-to-b from-transparent via-[#070B14]/25 to-transparent dark:via-transparent">
              <Suspense
                fallback={
                  <div className="flex h-[360px] w-full items-center justify-center rounded-3xl border border-white/10 bg-[#070B14]/60 font-mono text-xs text-slate-400 sm:h-[440px]">
                    Initializing PBR Neural Core...
                  </div>
                }
              >
                <NeuralCanvas3D
                  enabled={
                    websiteConfig.hero.show3DVisual &&
                    websiteConfig.animations.threeDEnabled &&
                    effectiveAnimationsEnabled
                  }
                  particlesEnabled={effectiveParticlesEnabled}
                />
              </Suspense>
              <div className="mt-1 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600 backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-neon-400" />
                  Interactive PBR Neural Core · Drag to Orbit
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Technologies Strip */}
        <div className="relative mx-auto mt-14 max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-slate-200/70 pt-6 dark:border-white/[0.08]">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              Built Across Modern Stacks
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
              {['PyTorch', 'TypeScript', 'React', 'ROS 2', 'Docker', 'Kubernetes', 'FastAPI', 'Three.js', 'Figma'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="transition-colors hover:text-electric-600 dark:hover:text-neon-400"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Admin-Ordered & Visibility-Controlled Sections */}
      {websiteConfig.homepageSections.map((section) => renderSection(section))}
    </div>
  );
};
