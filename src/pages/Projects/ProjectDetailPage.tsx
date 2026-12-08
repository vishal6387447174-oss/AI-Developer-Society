import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Layers, CheckCircle2, Cpu, Bookmark } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { ErrorState } from '@/components/ui/StateViews';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects, bookmarkedProjectIds, toggleProjectBookmark } = useEcosystem();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <ErrorState
          title="Project not found"
          description="The requested project case study does not exist or has not been published."
        />
        <div className="mt-6 text-center">
          <Link to="/projects">
            <Button variant="primary">Back to Showcase</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link
        to="/projects"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Project Showcase
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
            <SmartImage
              src={project.thumbnail}
              alt={project.title}
              fallbackLabel={project.title}
              className="h-72 w-full sm:h-96"
            />
          </div>

          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <Badge tone="blue">{project.category}</Badge>
              <Badge tone="emerald">{project.status}</Badge>
            </div>
            <h1 className="font-heading text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {project.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="glass-card p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Problem Statement
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.problemStatement}
              </p>
            </section>
            <section className="glass-card p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Proposed Solution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.proposedSolution}
              </p>
            </section>
          </div>

          <section className="glass-card p-6">
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
              <Layers className="h-5 w-5 text-electric-500 dark:text-neon-400" />
              System Architecture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.architecture}
            </p>

            <h3 className="mt-6 font-heading text-base font-bold text-slate-900 dark:text-white">
              Key Features
            </h3>
            <ul className="mt-3 space-y-2">
              {project.features.map((feat, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.screenshots.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                Screenshots & Previews
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.screenshots.map((shot, i) => (
                  <SmartImage
                    key={i}
                    src={shot}
                    alt={`${project.title} screenshot ${i + 1}`}
                    fallbackLabel={`Preview ${i + 1}`}
                    className="h-52 w-full rounded-2xl border border-slate-200 dark:border-white/10"
                  />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="glass-card space-y-4 p-6">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
              <Cpu className="h-5 w-5 text-electric-500 dark:text-neon-400" />
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-slate-200 pt-4 dark:border-white/10">
              <Button
                variant={bookmarkedProjectIds.includes(project.id) ? 'secondary' : 'outline'}
                className="w-full"
                onClick={() => toggleProjectBookmark(project.id)}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={bookmarkedProjectIds.includes(project.id) ? 'currentColor' : 'none'}
                />
                {bookmarkedProjectIds.includes(project.id) ? 'Saved in Vault' : 'Save to Vault'}
              </Button>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="block">
                <Button variant="primary" className="w-full">
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </Button>
              </a>
              {project.liveDemoUrl && (
                <a href={project.liveDemoUrl} target="_blank" rel="noreferrer" className="block">
                  <Button variant="outline" className="w-full">
                    <ExternalLink className="h-4 w-4" />
                    Launch Live Demo
                  </Button>
                </a>
              )}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
              Contributors
            </h2>
            <div className="mt-4 space-y-3">
              {project.developers.map((dev) => (
                <div key={dev.name} className="flex items-center gap-3">
                  <SmartImage
                    src={dev.avatar}
                    alt={dev.name}
                    fallbackLabel={dev.name}
                    className="h-10 w-10 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {dev.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{dev.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
