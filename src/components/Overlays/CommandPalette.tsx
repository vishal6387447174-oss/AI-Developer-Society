import React, { useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Compass,
  Cpu,
  Calendar,
  FolderGit2,
  Sun,
  Moon,
  ArrowRight,
  Command,
  LayoutDashboard,
  Mic,
  MicOff,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';
import { playUiTone } from '@/utils/soundFx';
import { cn } from '@/utils/cn';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Domains' | 'Events' | 'Projects' | 'Actions';
  title: string;
  subtitle?: string;
  icon: React.ComponentType<{ className?: string }>;
  onSelect: () => void;
}

export const CommandPalette: React.FC = () => {
  const { domains, events, projects, currentUser, visitorPrefs, updateVisitorPrefs, pushToast } =
    useEcosystem();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const { supported: micSupported, listening, start: startMic, stop: stopMic } =
    useVoiceRecognition((transcript) => {
      setQuery(transcript.replace(/^(open|go to|show)\s+/i, ''));
    });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('ads-open-command-palette', onCustomOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('ads-open-command-palette', onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const go = (to: string) => {
      navigate(to);
      setOpen(false);
    };

    const navItems: CommandItem[] = [
      { id: 'nav-home', group: 'Navigation', title: 'Home', subtitle: 'Overview & 3D Neural Hero', icon: Compass, onSelect: () => go('/') },
      { id: 'nav-about', group: 'Navigation', title: 'About Us', subtitle: 'Vision, Mission & Timeline', icon: Compass, onSelect: () => go('/about') },
      { id: 'nav-domains', group: 'Navigation', title: 'Technical Domains', subtitle: 'All 9 Engineering Guilds', icon: Cpu, onSelect: () => go('/domains') },
      { id: 'nav-events', group: 'Navigation', title: 'Events & Calendar', subtitle: 'Hackathons, Workshops & CTFs', icon: Calendar, onSelect: () => go('/events') },
      { id: 'nav-projects', group: 'Navigation', title: 'Project Showcase', subtitle: 'Peer-reviewed Student Builds', icon: FolderGit2, onSelect: () => go('/projects') },
      { id: 'nav-resources', group: 'Navigation', title: 'Resources & Learning Hub', subtitle: 'Roadmaps & Tutorials', icon: Compass, onSelect: () => go('/resources') },
      { id: 'nav-recruit', group: 'Navigation', title: 'Recruitment Portal', subtitle: 'Apply or Track Status', icon: Compass, onSelect: () => go('/recruitment') },
      { id: 'nav-community', group: 'Navigation', title: 'Community Hub', subtitle: 'Discussions & Team Formation', icon: Compass, onSelect: () => go('/community') },
      { id: 'nav-verify', group: 'Navigation', title: 'Verify Certificate', subtitle: 'Check Credential ID', icon: Compass, onSelect: () => go('/verify-certificate') },
    ];

    const domainItems: CommandItem[] = domains.map((d) => ({
      id: d.id,
      group: 'Domains',
      title: d.name,
      subtitle: d.tagline,
      icon: Cpu,
      onSelect: () => go(`/domains/${d.slug}`),
    }));

    const eventItems: CommandItem[] = events
      .filter((e) => e.status !== 'Archived')
      .map((ev) => ({
        id: ev.id,
        group: 'Events',
        title: ev.title,
        subtitle: `${ev.category} · ${ev.date}`,
        icon: Calendar,
        onSelect: () => go(`/events/${ev.slug}`),
      }));

    const projectItems: CommandItem[] = projects
      .filter((p) => p.status === 'Published' || p.status === 'Approved')
      .map((p) => ({
        id: p.id,
        group: 'Projects',
        title: p.title,
        subtitle: `${p.category} · ${p.techStack.slice(0, 3).join(', ')}`,
        icon: FolderGit2,
        onSelect: () => go(`/projects/${p.slug}`),
      }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'Actions',
        title: `Switch to ${visitorPrefs.themeMode === 'dark' ? 'Light' : 'Dark'} Mode`,
        subtitle: 'Toggle visitor theme immediately',
        icon: visitorPrefs.themeMode === 'dark' ? Sun : Moon,
        onSelect: () => {
          updateVisitorPrefs({
            themeMode: visitorPrefs.themeMode === 'dark' ? 'light' : 'dark',
          });
          setOpen(false);
        },
      },
      {
        id: 'act-dash',
        group: 'Actions',
        title: currentUser ? 'Open Student Dashboard' : 'Sign In / Switch Demo Account',
        subtitle: currentUser ? `Signed in as ${currentUser.fullName}` : 'Demo Student / Admin / Super Admin',
        icon: LayoutDashboard,
        onSelect: () => go(currentUser ? '/dashboard/student' : '/login'),
      },
    ];

    return [...actionItems, ...navItems, ...domainItems, ...eventItems, ...projectItems];
  }, [domains, events, projects, currentUser, visitorPrefs.themeMode, updateVisitorPrefs, navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          (item.subtitle?.toLowerCase().includes(q) ?? false) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-navy-900"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleListKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-white/10">
          <Search className="h-4 w-4 text-electric-500 dark:text-neon-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              listening
                ? 'Listening — say e.g. "Robotics" or "Projects"...'
                : 'Jump to pages, domains, events, projects, or actions...'
            }
            aria-label="Command palette search"
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={() => {
              if (listening) {
                stopMic();
              } else if (!micSupported) {
                pushToast('Voice Jump unavailable', 'Web Speech Recognition is not supported in this browser.', 'info');
              } else {
                playUiTone('listen', visitorPrefs.soundEffectsEnabled);
                startMic();
              }
            }}
            aria-label="Voice search command"
            title="Voice Jump"
            className={cn(
              'rounded-lg p-1.5 transition',
              listening
                ? 'bg-rose-500/15 text-rose-500'
                : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10'
            )}
          >
            {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>
          <kbd className="rounded-md border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-white/15 dark:text-slate-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
              No results matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.onSelect}
                  className={cn(
                    'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition',
                    isSelected
                      ? 'bg-electric-500/15 text-electric-700 dark:text-neon-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon className="h-4 w-4 flex-shrink-0 opacity-80" />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold">{item.title}</p>
                      {item.subtitle && (
                        <p className="truncate text-[11px] opacity-70">{item.subtitle}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-2">
                    <span className="rounded-md bg-slate-200/70 px-1.5 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-300">
                      {item.group}
                    </span>
                    {isSelected && <ArrowRight className="h-3.5 w-3.5" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-white/10 dark:bg-navy-950 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Command className="h-3 w-3" /> Quick Jump
          </span>
          <span>↑↓ Navigate · ↵ Open</span>
        </div>
      </div>
    </div>
  );
};
