import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Target,
  Compass,
  Lightbulb,
  Users,
  BookOpen,
  Cpu,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cn } from '@/utils/cn';

const TIMELINE_MILESTONES = [
  {
    year: '2023',
    title: 'Foundation of ADS Reading Group',
    detail:
      'Started as a 15-student deep learning paper reading circle in the Computer Science wing.',
  },
  {
    year: '2024',
    title: 'Expansion into 6 Core Engineering Guilds',
    detail:
      'Launched structured Web, Mobile, Robotics, and Data Science tracks alongside our first campus hackathon.',
  },
  {
    year: '2025',
    title: 'Open-Source Incubator & 9 Specialized Domains',
    detail:
      'Formalized 9 guilds including Cybersecurity, Cloud/DevOps, and UI/UX Design; shipped 40+ student builds.',
  },
  {
    year: '2026',
    title: 'ADS Digital Ecosystem & NeuralHack',
    detail:
      'Unified campus innovation hub connecting 400+ builders, mentored research cohorts, and verified credentials.',
  },
];

export const AboutPage: React.FC = () => {
  const { websiteConfig } = useEcosystem();
  const [activeYear, setActiveYear] = useState(TIMELINE_MILESTONES[3].year);

  return (
    <div className="pb-20">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-grid-pattern bg-[size:44px_44px] py-16 dark:border-white/10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Badge tone="cyan" className="mb-4">
              About {websiteConfig.societyName} (Demo Profile)
            </Badge>
            <h1 className="font-heading text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              {websiteConfig.tagline}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {websiteConfig.aboutContent.story}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/domains">
                <Button variant="primary">
                  Explore 9 Domains <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/recruitment">
                <Button variant="outline">Apply for Membership</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Philosophy */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Our Vision',
                body: websiteConfig.aboutContent.vision,
                tone: 'text-electric-500 dark:text-neon-400',
              },
              {
                icon: Target,
                title: 'Our Mission',
                body: websiteConfig.aboutContent.mission,
                tone: 'text-violet-500 dark:text-violet-400',
              },
              {
                icon: Lightbulb,
                title: 'Our Philosophy',
                body: websiteConfig.aboutContent.philosophy,
                tone: 'text-emerald-500 dark:text-emerald-400',
              },
            ].map((card) => (
              <article key={card.title} className="glass-card p-6">
                <card.icon className={cn('mb-4 h-7 w-7', card.tone)} />
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  {card.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Objectives & What We Do */}
      <section className="bg-slate-50/70 py-16 dark:bg-navy-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <Badge tone="blue" className="mb-3">
                Core Objectives & Culture
              </Badge>
              <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white">
                What We Do & Why Join ADS
              </h2>
              <ul className="mt-6 space-y-3">
                {websiteConfig.aboutContent.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-electric-500 dark:text-neon-400" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Cpu,
                    title: 'Applied Innovation Culture',
                    text: 'Weekly build sprints where ideas become deployed demos, not just slide decks.',
                  },
                  {
                    icon: BookOpen,
                    title: 'Learning Opportunities',
                    text: 'Structured beginner-to-advanced roadmaps, paper clubs, and code reviews.',
                  },
                  {
                    icon: Users,
                    title: 'Cross-Domain Squads',
                    text: 'Pair AI researchers with web, mobile, cloud, and UI/UX student engineers.',
                  },
                  {
                    icon: Sparkles,
                    title: 'Hackathon Readiness',
                    text: 'Dedicated mentor office hours and rapid prototyping toolkits.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-navy-900/70"
                  >
                    <item.icon className="mb-2 h-5 w-5 text-electric-500 dark:text-neon-400" />
                    <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl dark:border-white/10">
              <SmartImage
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                alt="ADS Technical Workshop and Mentorship"
                fallbackLabel="ADS Innovation Culture"
                className="h-[460px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Society Timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Journey (Demo Timeline)"
            title="Society Evolution"
            subtitle="Explore key milestones as ADS grew from a small reading group into a 9-guild campus ecosystem."
          />

          <div className="mx-auto max-w-4xl">
            <div className="flex flex-wrap justify-center gap-2">
              {TIMELINE_MILESTONES.map((m) => (
                <button
                  key={m.year}
                  type="button"
                  onClick={() => setActiveYear(m.year)}
                  className={cn(
                    'rounded-xl border px-5 py-2.5 font-heading text-sm font-bold transition',
                    activeYear === m.year
                      ? 'border-electric-500 bg-accent-gradient text-white shadow-glow'
                      : 'border-slate-200 text-slate-600 hover:border-electric-500 dark:border-white/10 dark:text-slate-300'
                  )}
                >
                  {m.year}
                </button>
              ))}
            </div>

            {TIMELINE_MILESTONES.filter((m) => m.year === activeYear).map((active) => (
              <div key={active.year} className="glass-card mt-6 p-8 text-center">
                <span className="font-mono text-xs uppercase tracking-widest text-electric-600 dark:text-neon-400">
                  Milestone · {active.year}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                  {active.title}
                </h3>
                <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-300">
                  {active.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Support */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="glass-card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-electric-500/15 text-electric-600 dark:text-neon-400">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div>
                <Badge tone="emerald" className="mb-2">
                  Faculty Support & Mentorship
                </Badge>
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  {websiteConfig.facultyAdvisorName}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {websiteConfig.collegeName} · Guiding research ethics, academic lab access, and
                  interdisciplinary partnerships.
                </p>
              </div>
            </div>
            <a
              href={`mailto:${websiteConfig.facultyAdvisorEmail}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-electric-500 dark:border-white/15 dark:text-slate-200"
            >
              <Mail className="h-4 w-4" />
              Faculty Contact
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
