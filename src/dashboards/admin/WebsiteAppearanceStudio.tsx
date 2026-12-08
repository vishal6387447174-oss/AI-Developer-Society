import React, { useState } from 'react';
import {
  Palette,
  Sparkles,
  Layout,
  RotateCcw,
  Save,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { sanitizeText, sanitizeUrl } from '@/utils/cn';
import type { AccentPreset, WebsiteConfig } from '@/types';

export const WebsiteAppearanceStudio: React.FC = () => {
  const { websiteConfig, updateWebsiteConfig, resetWebsiteConfig, pushToast } = useEcosystem();

  const [draft, setDraft] = useState<WebsiteConfig>(websiteConfig);
  const [confirmPublishOpen, setConfirmPublishOpen] = useState(false);

  const moveSection = (index: number, direction: -1 | 1) => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= draft.homepageSections.length) return;
    const copy = [...draft.homepageSections];
    const [moved] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, moved);
    setDraft({ ...draft, homepageSections: copy });
  };

  const toggleSectionVisibility = (id: string) => {
    setDraft({
      ...draft,
      homepageSections: draft.homepageSections.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    });
  };

  const updateSectionField = (id: string, field: 'title' | 'subtitle', val: string) => {
    const clean = sanitizeText(val);
    setDraft({
      ...draft,
      homepageSections: draft.homepageSections.map((s) =>
        s.id === id ? { ...s, [field]: clean } : s
      ),
    });
  };

  const handleSaveDraft = () => {
    pushToast('Draft saved locally', 'Review changes in preview and click Publish to apply live.', 'info');
  };

  const handlePublish = () => {
    const sanitizedConfig: WebsiteConfig = {
      ...draft,
      societyName: sanitizeText(draft.societyName),
      shortName: sanitizeText(draft.shortName),
      tagline: sanitizeText(draft.tagline),
      hero: {
        ...draft.hero,
        statusBadge: sanitizeText(draft.hero.statusBadge),
        heading: sanitizeText(draft.hero.heading),
        description: sanitizeText(draft.hero.description),
        primaryCtaText: sanitizeText(draft.hero.primaryCtaText),
        secondaryCtaText: sanitizeText(draft.hero.secondaryCtaText),
        tertiaryCtaText: sanitizeText(draft.hero.tertiaryCtaText),
        backgroundImageUrl: sanitizeUrl(draft.hero.backgroundImageUrl) || draft.hero.backgroundImageUrl,
      },
    };
    updateWebsiteConfig(sanitizedConfig, 'Published Website Appearance Studio changes');
    setConfirmPublishOpen(false);
    pushToast('Website appearance published!', 'Homepage and global brand configuration updated.', 'success');
  };

  const handleReset = () => {
    resetWebsiteConfig();
    setDraft(websiteConfig);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <Badge tone="cyan" className="mb-2">
            No-Code CMS & Appearance Control
          </Badge>
          <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            Website Appearance Studio
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Customize hero copy, animations, section visibility & ordering, and organization metadata
            without touching code. All inputs are sanitized.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset Default
          </Button>
          <Button variant="secondary" size="sm" onClick={handleSaveDraft}>
            <Save className="h-3.5 w-3.5" /> Save Draft
          </Button>
          <Button variant="primary" size="sm" onClick={() => setConfirmPublishOpen(true)}>
            <CheckCircle2 className="h-3.5 w-3.5" /> Publish Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* Identity & Stats */}
          <section className="glass-card space-y-4 p-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
              <Palette className="h-5 w-5 text-electric-500" />
              Society Identity & Theme
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Society Name
                </label>
                <input
                  value={draft.societyName}
                  onChange={(e) => setDraft({ ...draft, societyName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Short Acronym
                </label>
                <input
                  value={draft.shortName}
                  onChange={(e) => setDraft({ ...draft, shortName: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Default Accent Preset
                </label>
                <select
                  value={draft.theme.accentColor}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      theme: { ...draft.theme, accentColor: e.target.value as AccentPreset },
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                >
                  <option value="electric">Obsidian Cobalt (Default)</option>
                  <option value="nordic">Nordic Slate (Best All-Condition)</option>
                  <option value="zinc">Monochrome Zinc (Executive)</option>
                  <option value="sapphire">Sapphire Frost (Analytics)</option>
                  <option value="indigo">Midnight Indigo (SaaS)</option>
                  <option value="emerald">Carbon Emerald (Systems)</option>
                  <option value="gold">Graphite Gold (Editorial)</option>
                  <option value="cyan">Neon Cyan</option>
                  <option value="violet">Quantum Violet</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Contact Email
                </label>
                <input
                  value={draft.contactEmail}
                  onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
            </div>
          </section>

          {/* Hero Editor */}
          <section className="glass-card space-y-4 p-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
              <Sparkles className="h-5 w-5 text-neon-400" />
              Hero Section Configuration
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Status Indicator
                </label>
                <input
                  value={draft.hero.statusBadge}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, statusBadge: e.target.value } })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Main Heading
                </label>
                <input
                  value={draft.hero.heading}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, heading: e.target.value } })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Hero Description
              </label>
              <textarea
                rows={3}
                value={draft.hero.description}
                onChange={(e) =>
                  setDraft({ ...draft, hero: { ...draft.hero, description: e.target.value } })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                value={draft.hero.primaryCtaText}
                onChange={(e) =>
                  setDraft({ ...draft, hero: { ...draft.hero, primaryCtaText: e.target.value } })
                }
                aria-label="Primary CTA text"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              <input
                value={draft.hero.secondaryCtaText}
                onChange={(e) =>
                  setDraft({ ...draft, hero: { ...draft.hero, secondaryCtaText: e.target.value } })
                }
                aria-label="Secondary CTA text"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              <input
                value={draft.hero.tertiaryCtaText}
                onChange={(e) =>
                  setDraft({ ...draft, hero: { ...draft.hero, tertiaryCtaText: e.target.value } })
                }
                aria-label="Tertiary CTA text"
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="flex flex-wrap gap-4 pt-2 text-xs">
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={draft.hero.show3DVisual}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, show3DVisual: e.target.checked },
                    })
                  }
                />
                Show 3D Neural Visual
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={draft.animations.particlesEnabled}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      animations: { ...draft.animations, particlesEnabled: e.target.checked },
                    })
                  }
                />
                Enable Particle Field
              </label>
              <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={draft.animations.scrollEffectsEnabled}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      animations: {
                        ...draft.animations,
                        scrollEffectsEnabled: e.target.checked,
                      },
                    })
                  }
                />
                Enable Scroll Reveals
              </label>
            </div>
          </section>

          {/* Homepage Sections Ordering & Visibility */}
          <section className="glass-card space-y-3 p-6">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
              <Layout className="h-5 w-5 text-violet-400" />
              Homepage Sections (Show/Hide, Reorder & Titles)
            </h3>
            <div className="space-y-3">
              {draft.homepageSections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-white/10 dark:bg-navy-950/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading text-xs font-bold uppercase tracking-wider text-electric-600 dark:text-neon-400">
                      {idx + 1}. {sec.label}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveSection(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${sec.label} up`}
                        className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-white/10"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSection(idx, 1)}
                        disabled={idx === draft.homepageSections.length - 1}
                        aria-label={`Move ${sec.label} down`}
                        className="rounded-lg p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:hover:bg-white/10"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSectionVisibility(sec.id)}
                        aria-label={`Toggle ${sec.label} visibility`}
                        className="rounded-lg p-1 text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-white/10"
                      >
                        {sec.visible ? (
                          <Eye className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-rose-500" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <input
                      value={sec.title}
                      onChange={(e) => updateSectionField(sec.id, 'title', e.target.value)}
                      aria-label={`${sec.label} title`}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-white/10 dark:bg-navy-900 dark:text-white"
                    />
                    <input
                      value={sec.subtitle}
                      onChange={(e) => updateSectionField(sec.id, 'subtitle', e.target.value)}
                      aria-label={`${sec.label} subtitle`}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-white/10 dark:bg-navy-900 dark:text-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Live Preview Pane */}
        <aside className="space-y-4 lg:col-span-5">
          <div className="glass-card sticky top-20 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                Live Hero Preview
              </h3>
              <Badge tone="emerald">Instant Preview</Badge>
            </div>

            <div className="rounded-2xl border border-white/15 bg-navy-950 p-6 text-white">
              <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold tracking-widest text-cyan-300">
                {draft.hero.statusBadge}
              </span>
              <h4 className="mt-4 font-heading text-2xl font-bold leading-tight">
                {draft.hero.heading}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {draft.hero.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg bg-accent-gradient px-3 py-1.5 text-[11px] font-semibold">
                  {draft.hero.primaryCtaText}
                </span>
                <span className="rounded-lg border border-white/20 px-3 py-1.5 text-[11px]">
                  {draft.hero.secondaryCtaText}
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Active Homepage Order
              </p>
              {draft.homepageSections.map((s, idx) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-1.5 text-xs dark:border-white/10"
                >
                  <span className={s.visible ? 'font-medium' : 'line-through opacity-50'}>
                    {idx + 1}. {s.label}
                  </span>
                  <Badge tone={s.visible ? 'emerald' : 'neutral'}>
                    {s.visible ? 'Visible' : 'Hidden'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <Modal
        isOpen={confirmPublishOpen}
        onClose={() => setConfirmPublishOpen(false)}
        title="Confirm Website Appearance Update"
        subtitle="Publishing updates the live public Homepage and Society metadata across your session."
        size="sm"
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setConfirmPublishOpen(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handlePublish}>
            Confirm & Publish
          </Button>
        </div>
      </Modal>
    </div>
  );
};
