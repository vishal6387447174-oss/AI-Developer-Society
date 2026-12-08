import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  LogOut,
  ArrowLeft,
  Sun,
  Moon,
  Search,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { useEcosystem } from '@/context/EcosystemContext';
import { playUiTone } from '@/utils/soundFx';
import { cn } from '@/utils/cn';

export interface SidebarNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string | number;
}

interface DashboardLayoutProps {
  title: string;
  roleLabel: string;
  navItems: SidebarNavItem[];
  activeTab: string;
  onSelectTab: (id: string) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  title,
  roleLabel,
  navItems,
  activeTab,
  onSelectTab,
  children,
}) => {
  const {
    websiteConfig,
    currentUser,
    logout,
    visitorPrefs,
    updateVisitorPrefs,
    effectiveAnimationsEnabled,
  } = useEcosystem();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSelect = (id: string) => {
    playUiTone('tap', visitorPrefs.soundEffectsEnabled);
    onSelectTab(id);
    setSidebarOpen(false);
  };

  const activeItemLabel = navItems.find((n) => n.id === activeTab)?.label ?? 'Overview';

  return (
    <div className="relative flex min-h-screen bg-[var(--surface-bg)] text-slate-900 dark:text-slate-100">
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-72 top-0 h-72 w-[520px] rounded-full bg-electric-500/[0.06] blur-[140px]"
      />

      {/* Desktop Sidebar — Adaptive Spatial Rail */}
      <aside className="hidden w-72 flex-shrink-0 flex-col border-r border-[var(--border-subtle)] bg-[var(--surface-elevated)] backdrop-blur-2xl lg:flex">
        <div className="border-b border-[var(--border-subtle)] p-5">
          <Link to="/" className="block">
            <BrandLogo
              shortName={websiteConfig.shortName}
              societyName={websiteConfig.societyName}
              size="sm"
            />
          </Link>
          <div className="mt-3.5 flex items-center justify-between gap-2">
            <Badge tone="cyan" className="font-mono text-[10px]">
              {roleLabel}
            </Badge>
            <Link
              to="/"
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-slate-100 hover:text-electric-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-neon-400"
            >
              <ArrowLeft className="h-3 w-3" /> Public Site
            </Link>
          </div>
        </div>

        <nav
          aria-label={`${title} navigation`}
          className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4"
        >
          <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            Workspace Modules
          </p>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={cn(
                  'relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors',
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.04] dark:hover:text-slate-100'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={effectiveAnimationsEnabled ? `dash-nav-${title}` : undefined}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-xl border border-electric-500/25 bg-electric-500/10 dark:border-white/10 dark:bg-white/[0.07]"
                  >
                    <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-accent-gradient" />
                  </motion.span>
                )}

                <span className="relative z-10 flex items-center gap-2.5">
                  <item.icon
                    className={cn(
                      'h-4 w-4 flex-shrink-0',
                      isActive ? 'text-electric-600 dark:text-neon-400' : 'opacity-75'
                    )}
                  />
                  <span>{item.label}</span>
                </span>

                {item.badge !== undefined && (
                  <span
                    className={cn(
                      'relative z-10 rounded-full px-2 py-0.5 font-mono text-[10px]',
                      isActive
                        ? 'bg-electric-500/20 text-electric-700 dark:bg-neon-400/20 dark:text-neon-400'
                        : 'bg-slate-200/80 text-slate-600 dark:bg-white/[0.07] dark:text-slate-300'
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200/80 p-4 dark:border-white/[0.07]">
          {currentUser && (
            <div className="mb-3 flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-white/[0.07] dark:bg-white/[0.03]">
              <SmartImage
                src={currentUser.avatar}
                alt={currentUser.fullName}
                fallbackLabel={currentUser.fullName}
                className="h-9 w-9 rounded-lg"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                  {currentUser.fullName}
                </p>
                <p className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {currentUser.designation}
                </p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-500/10 dark:border-white/[0.08] dark:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-slate-950/75 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="flex h-full w-72 flex-col border-r border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <Badge tone="cyan">{roleLabel}</Badge>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium',
                    activeTab === item.id
                      ? 'border border-electric-500/30 bg-electric-500/15 text-electric-700 dark:text-neon-400'
                      : 'text-slate-700 dark:text-slate-300'
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="space-y-2 border-t border-slate-200 pt-3 dark:border-white/10">
              <Link
                to="/"
                className="block rounded-xl border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 dark:border-white/10 dark:text-slate-200"
              >
                Return to Public Site
              </Link>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="w-full rounded-xl bg-rose-600 py-2 text-xs font-semibold text-white"
              >
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface-nav-scrolled)] px-4 py-3 backdrop-blur-2xl sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open dashboard menu"
              className="rounded-xl border border-slate-200 p-2 text-slate-700 dark:border-white/10 dark:text-slate-200 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <span className="truncate">{title}</span>
                <ChevronRight className="h-3 w-3 flex-shrink-0 opacity-60" />
                <span className="truncate font-semibold text-electric-600 dark:text-neon-400">
                  {activeItemLabel}
                </span>
              </div>
              <h1 className="truncate font-heading text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                {activeItemLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('ads-open-command-palette'))}
              aria-label="Open quick command palette"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 px-2.5 py-1.5 text-xs text-slate-600 transition hover:border-electric-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="font-mono text-[10px] opacity-80">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() =>
                updateVisitorPrefs({
                  themeMode: visitorPrefs.themeMode === 'dark' ? 'light' : 'dark',
                })
              }
              aria-label="Toggle theme"
              className="rounded-xl border border-slate-200/80 p-2 text-slate-700 transition hover:border-electric-500 dark:border-white/10 dark:text-slate-200"
            >
              {visitorPrefs.themeMode === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {currentUser?.role === 'superadmin' && (
              <Link
                to="/dashboard/superadmin"
                className="hidden items-center gap-1 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-600 dark:text-violet-300 sm:inline-flex"
              >
                <Sparkles className="h-3 w-3" />
                Super Admin
              </Link>
            )}
            {(currentUser?.role === 'admin' || currentUser?.role === 'superadmin') && (
              <Link
                to="/dashboard/admin"
                className="hidden rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:text-neon-400 sm:inline-block"
              >
                Admin Panel
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={effectiveAnimationsEnabled ? { opacity: 0, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={effectiveAnimationsEnabled ? { opacity: 0, y: -4 } : undefined}
              transition={{ duration: 0.16, ease: 'easeOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
