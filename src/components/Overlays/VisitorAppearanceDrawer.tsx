import React from 'react';
import { SlidersHorizontal, Sun, Moon, Sparkles, Layout, RotateCcw, X } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { DEFAULT_VISITOR_PREFERENCES } from '@/data/websiteConfig';
import type { AccentPreset } from '@/types';
import { cn } from '@/utils/cn';

interface VisitorAppearanceDrawerProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const ACCENT_OPTIONS: { id: AccentPreset; label: string; dot: string; tag: string }[] = [
  { id: 'electric', label: 'Obsidian Cobalt', dot: 'bg-blue-500', tag: 'Default' },
  { id: 'nordic', label: 'Nordic Slate', dot: 'bg-sky-400', tag: 'All-Light' },
  { id: 'zinc', label: 'Monochrome Zinc', dot: 'bg-zinc-300', tag: 'Executive' },
  { id: 'sapphire', label: 'Sapphire Frost', dot: 'bg-indigo-500', tag: 'Analytics' },
  { id: 'indigo', label: 'Midnight Indigo', dot: 'bg-indigo-400', tag: 'SaaS' },
  { id: 'emerald', label: 'Carbon Emerald', dot: 'bg-emerald-500', tag: 'Systems' },
  { id: 'gold', label: 'Graphite Gold', dot: 'bg-amber-400', tag: 'Editorial' },
  { id: 'cyan', label: 'Neon Cyan', dot: 'bg-cyan-400', tag: 'Cyber' },
  { id: 'violet', label: 'Quantum Violet', dot: 'bg-violet-500', tag: 'AI Lab' },
];

export const VisitorAppearanceDrawer: React.FC<VisitorAppearanceDrawerProps> = ({
  isOpen,
  onToggle,
  onClose,
}) => {
  const { visitorPrefs, updateVisitorPrefs } = useEcosystem();

  const ToggleRow: React.FC<{
    label: string;
    description: string;
    checked: boolean;
    onChange: (val: boolean) => void;
  }> = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 p-3 dark:border-white/10">
      <div>
        <p className="text-xs font-semibold text-slate-900 dark:text-white">{label}</p>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-6 w-11 flex-shrink-0 items-center rounded-full transition-colors',
          checked ? 'bg-electric-500' : 'bg-slate-300 dark:bg-slate-700'
        )}
      >
        <span
          className={cn(
            'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
            checked ? 'translate-x-6' : 'translate-x-1'
          )}
        />
      </button>
    </div>
  );

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-label="Customize visitor appearance preferences"
        title="Visitor Appearance Settings"
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-lg backdrop-blur-md transition hover:border-electric-500 hover:shadow-glow dark:border-white/15 dark:bg-navy-900/90 dark:text-white"
      >
        <SlidersHorizontal className="h-4 w-4 text-electric-500 dark:text-neon-400" />
        <span className="hidden sm:inline">Appearance</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs" onClick={onClose}>
          <aside
            aria-label="Visitor Appearance Preferences"
            className="h-full w-full max-w-sm overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-navy-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-white/10">
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  Visitor Preferences
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Saved locally in your browser only.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appearance panel"
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5">
              {/* Theme Mode */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Color Theme
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => updateVisitorPrefs({ themeMode: 'dark' })}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition',
                      visitorPrefs.themeMode === 'dark'
                        ? 'border-electric-500 bg-electric-500/15 text-electric-600 dark:text-neon-400'
                        : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                    )}
                  >
                    <Moon className="h-4 w-4" />
                    Dark Futuristic
                  </button>
                  <button
                    type="button"
                    onClick={() => updateVisitorPrefs({ themeMode: 'light' })}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition',
                      visitorPrefs.themeMode === 'light'
                        ? 'border-electric-500 bg-electric-500/15 text-electric-600 dark:text-neon-400'
                        : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                    )}
                  >
                    <Sun className="h-4 w-4" />
                    Minimal Light
                  </button>
                </div>
              </div>

              {/* Accent Color */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Accent Spectrum
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ACCENT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateVisitorPrefs({ accentColor: opt.id })}
                      className={cn(
                        'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition',
                        visitorPrefs.accentColor === opt.id
                          ? 'border-electric-500 bg-electric-500/10 text-slate-900 dark:text-white'
                          : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                      )}
                    >
                      <span className={cn('h-3 w-3 rounded-full', opt.dot)} />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout Density */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Layout className="h-3.5 w-3.5" /> Layout Density
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['comfortable', 'compact'] as const).map((density) => (
                    <button
                      key={density}
                      type="button"
                      onClick={() => updateVisitorPrefs({ layoutDensity: density })}
                      className={cn(
                        'rounded-xl border py-2 text-xs font-semibold capitalize transition',
                        visitorPrefs.layoutDensity === density
                          ? 'border-electric-500 bg-electric-500/15 text-electric-600 dark:text-neon-400'
                          : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                      )}
                    >
                      {density}
                    </button>
                  ))}
                </div>
              </div>

              {/* Motion & FX Toggles */}
              <div className="space-y-2.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <Sparkles className="h-3.5 w-3.5" /> Motion & Effects
                </span>
                <ToggleRow
                  label="Interface Animations"
                  description="Smooth transitions and scroll reveals"
                  checked={visitorPrefs.animationsEnabled}
                  onChange={(val) => updateVisitorPrefs({ animationsEnabled: val })}
                />
                <ToggleRow
                  label="Reduced Motion (Accessibility)"
                  description="Minimize motion effects globally"
                  checked={visitorPrefs.reducedMotion}
                  onChange={(val) => updateVisitorPrefs({ reducedMotion: val })}
                />
                <ToggleRow
                  label="Hero Particle Field"
                  description="3D ambient neural particles"
                  checked={visitorPrefs.particlesEnabled}
                  onChange={(val) => updateVisitorPrefs({ particlesEnabled: val })}
                />
                <ToggleRow
                  label="Subtle UI Audio Cues"
                  description="Optional tactile feedback indicator"
                  checked={visitorPrefs.soundEffectsEnabled}
                  onChange={(val) => updateVisitorPrefs({ soundEffectsEnabled: val })}
                />
              </div>

              <div className="border-t border-slate-200 pt-4 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => updateVisitorPrefs(DEFAULT_VISITOR_PREFERENCES)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Personal Preferences
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
