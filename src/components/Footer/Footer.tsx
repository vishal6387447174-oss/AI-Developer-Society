import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Instagram, MessageSquare, Youtube, Mail, MapPin } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Modal } from '@/components/ui/Modal';
import { useEcosystem } from '@/context/EcosystemContext';

export const Footer: React.FC = () => {
  const { websiteConfig, domains } = useEcosystem();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo
              shortName={websiteConfig.shortName}
              societyName={websiteConfig.societyName}
            />
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {websiteConfig.tagline} A student-led AI innovation, engineering, and open-source
              research community.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { icon: Github, href: websiteConfig.socialLinks.github, label: 'GitHub' },
                { icon: Linkedin, href: websiteConfig.socialLinks.linkedin, label: 'LinkedIn' },
                { icon: Instagram, href: websiteConfig.socialLinks.instagram, label: 'Instagram' },
                { icon: MessageSquare, href: websiteConfig.socialLinks.discord, label: 'Discord' },
                { icon: Youtube, href: websiteConfig.socialLinks.youtube, label: 'YouTube' },
              ].map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="rounded-xl border border-slate-200 p-2 text-slate-600 transition hover:border-electric-500 hover:text-electric-600 dark:border-white/10 dark:text-slate-400 dark:hover:border-neon-400 dark:hover:text-neon-400"
                >
                  <soc.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {[
                { label: 'About Society', to: '/about' },
                { label: 'Events & Hackathons', to: '/events' },
                { label: 'Project Showcase', to: '/projects' },
                { label: 'Learning Hub & Roadmaps', to: '/resources' },
                { label: 'Recruitment Portal', to: '/recruitment' },
                { label: 'Innovation Gallery', to: '/gallery' },
                { label: 'Verify Certificate', to: '/verify-certificate' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="transition hover:text-electric-600 dark:hover:text-neon-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Domains */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Technical Domains
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {domains.slice(0, 7).map((dom) => (
                <li key={dom.id}>
                  <Link
                    to={`/domains/${dom.slug}`}
                    className="transition hover:text-electric-600 dark:hover:text-neon-400"
                  >
                    {dom.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/domains"
                  className="font-medium text-electric-600 hover:underline dark:text-neon-400"
                >
                  View all 9 guilds →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Campus Info */}
          <div className="space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Contact & Campus
            </h3>
            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500 dark:text-neon-400" />
                <a
                  href={`mailto:${websiteConfig.contactEmail}`}
                  className="break-all hover:text-electric-600 dark:hover:text-neon-400"
                >
                  {websiteConfig.contactEmail}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-electric-500 dark:text-neon-400" />
                <span>{websiteConfig.collegeAddress}</span>
              </div>
              <p className="rounded-xl border border-slate-200 bg-white/60 p-3 text-xs dark:border-white/10 dark:bg-navy-900/60">
                Demo Notice: Placeholder campus details, sample metrics, and demo accounts are
                configurable via the Admin Appearance Studio.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {websiteConfig.societyName}. Built for student
            innovation.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Terms & Conditions
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 transition hover:border-electric-500 hover:text-electric-600 dark:border-white/15 dark:text-slate-200 dark:hover:border-neon-400"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <Modal
        isOpen={legalModal !== null}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? 'Privacy Policy (Frontend Milestone)' : 'Terms & Conditions'}
      >
        <div className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {legalModal === 'privacy' ? (
            <>
              <p>
                This frontend prototype stores visitor preferences (theme, reduced motion, accent
                color) and demo session state strictly inside your browser&apos;s localStorage.
              </p>
              <p>
                In production deployment (Phase 9), member profiles, recruitment applications, and
                event registrations are protected under role-based server authorization, encrypted
                transport, and campus privacy guidelines.
              </p>
            </>
          ) : (
            <>
              <p>
                Members participating in AI Developer Society events, open-source repositories, and
                community forums agree to uphold academic integrity, respectful collaboration, and
                responsible AI engineering standards.
              </p>
              <p>
                Demo digital membership cards and sample certificates shown in this prototype are
                for interface preview and must not be represented as official university credentials.
              </p>
            </>
          )}
        </div>
      </Modal>
    </footer>
  );
};
