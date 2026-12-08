import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sun,
  Moon,
  SlidersHorizontal,
  Bell,
  Menu,
  X,
  ChevronDown,
  ShieldAlert,
  LayoutDashboard,
  LogOut,
  UserCircle2,
  CheckCheck,
  Sparkles,
  Search,
  ArrowUpRight,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { useEcosystem } from '@/context/EcosystemContext';
import { cn } from '@/utils/cn';

interface NavbarProps {
  onOpenAppearance: () => void;
}

const EXPLORE_LINKS = [
  { label: 'Home', to: '/', desc: 'Overview & 3D Core' },
  { label: 'About Us', to: '/about', desc: 'Vision, Mission & Timeline' },
  { label: 'Our Team', to: '/team', desc: 'Leadership & Faculty' },
  { label: 'Innovation Gallery', to: '/gallery', desc: 'Labs & Hackathons' },
  { label: 'Achievements', to: '/achievements', desc: 'Leaderboard & Badges' },
  { label: 'Verify Certificate', to: '/verify-certificate', desc: 'Credential Check' },
  { label: 'Contact', to: '/contact', desc: 'Campus & Collaborations' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenAppearance }) => {
  const {
    websiteConfig,
    visitorPrefs,
    updateVisitorPrefs,
    currentUser,
    logout,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    domains,
  } = useEcosystem();

  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [exploreDropdown, setExploreDropdown] = useState(false);
  const [domainsDropdown, setDomainsDropdown] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isAdmin = currentUser?.role === 'admin' || currentUser?.role === 'superadmin';

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] border-t-[var(--border-top-specular)] px-4 py-2.5 transition-all duration-300 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
          scrolled
            ? 'bg-[var(--surface-nav-scrolled)] shadow-2xl'
            : 'bg-[var(--surface-nav)] shadow-lg'
        )}
      >
        {/* Brand */}
        <Link to="/" className="flex-shrink-0 rounded-xl focus-visible:ring-2">
          <BrandLogo
            shortName={websiteConfig.shortName}
            societyName={websiteConfig.societyName}
            size="sm"
          />
        </Link>

        {/* Clean 6-Item Desktop Capsule Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {/* Explore Mega-Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setExploreDropdown(true)}
            onMouseLeave={() => setExploreDropdown(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              Explore
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </button>
            {exploreDropdown && (
              <div className="absolute left-0 top-full w-72 pt-2.5">
                <div className="glass-panel rounded-2xl p-2 shadow-2xl">
                  <div className="mb-1 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                    Ecosystem Directory
                  </div>
                  {EXPLORE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setExploreDropdown(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 transition hover:bg-slate-900/5 dark:hover:bg-white/5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-slate-900 dark:text-white">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {item.desc}
                        </p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Guilds Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDomainsDropdown(true)}
            onMouseLeave={() => setDomainsDropdown(false)}
          >
            <NavLink
              to="/domains"
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors',
                  isActive
                    ? 'bg-electric-500/15 text-electric-600 dark:text-neon-400'
                    : 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                )
              }
            >
              Guilds
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            </NavLink>
            {domainsDropdown && (
              <div className="absolute left-0 top-full w-72 pt-2.5">
                <div className="glass-panel rounded-2xl p-2 shadow-2xl">
                  <div className="mb-1 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                    9 Technical Domains
                  </div>
                  {domains.map((dom, idx) => (
                    <Link
                      key={dom.id}
                      to={`/domains/${dom.slug}`}
                      onClick={() => setDomainsDropdown(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-900/5 hover:text-electric-600 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-neon-400"
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-slate-400">
                          0{idx + 1}
                        </span>
                        {dom.name}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {dom.memberCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {[
            { label: 'Events', to: '/events' },
            { label: 'Projects', to: '/projects' },
            { label: 'Resources', to: '/resources' },
            { label: 'Community', to: '/community' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap',
                  isActive
                    ? 'text-electric-600 dark:text-neon-400'
                    : 'text-slate-700 hover:bg-slate-900/5 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl border border-electric-500/25 bg-electric-500/12 dark:border-white/10 dark:bg-white/[0.08]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5">
          {/* Quick Command Palette Trigger */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('ads-open-command-palette'))}
            aria-label="Open quick command palette (Ctrl+K)"
            title="Quick Jump (Ctrl+K / Cmd+K)"
            className="hidden items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white/70 px-2.5 py-1.5 text-xs text-slate-600 transition hover:border-electric-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <kbd className="font-mono text-[10px] opacity-80">⌘K</kbd>
          </button>

          {/* Theme Switcher */}
          <button
            type="button"
            onClick={() =>
              updateVisitorPrefs({
                themeMode: visitorPrefs.themeMode === 'dark' ? 'light' : 'dark',
              })
            }
            aria-label={`Switch to ${visitorPrefs.themeMode === 'dark' ? 'light' : 'dark'} theme`}
            title="Toggle Dark / Light Theme"
            className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            {visitorPrefs.themeMode === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-300" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </button>

          {/* Visitor Appearance Settings */}
          <button
            type="button"
            onClick={onOpenAppearance}
            aria-label="Open visitor appearance settings"
            title="Visitor Appearance Settings"
            className="rounded-xl p-2 text-slate-700 transition hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((o) => !o)}
              aria-label="Open notifications"
              className="relative rounded-xl p-2 text-slate-700 transition hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-500" />
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="glass-panel absolute right-0 top-full mt-3 w-80 rounded-2xl p-3 shadow-2xl sm:w-96">
                <div className="mb-2 flex items-center justify-between border-b border-slate-200 pb-2 dark:border-white/10">
                  <span className="font-heading text-sm font-semibold text-slate-900 dark:text-white">
                    Notifications ({unreadCount} unread)
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-xs font-medium text-electric-600 hover:underline dark:text-neon-400"
                    >
                      <CheckCheck className="h-3.5 w-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-72 space-y-2 overflow-y-auto">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(n.id);
                        setNotifOpen(false);
                        if (n.link) navigate(n.link);
                      }}
                      className={cn(
                        'w-full rounded-xl p-2.5 text-left transition',
                        n.read
                          ? 'opacity-70 hover:bg-slate-900/5 dark:hover:bg-white/5'
                          : 'bg-electric-500/10 hover:bg-electric-500/15'
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900 dark:text-white">
                          {n.title}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">
                          {n.createdAt}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {n.message}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Auth / Portal Controls */}
          {currentUser ? (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-2.5 py-1.5 text-xs font-medium text-slate-900 transition hover:border-electric-500 dark:border-white/15 dark:bg-white/[0.06] dark:text-white"
              >
                <UserCircle2 className="h-4 w-4 text-electric-500 dark:text-neon-400" />
                <span className="hidden max-w-[90px] truncate sm:inline">
                  {currentUser.fullName.split(' ')[0]}
                </span>
                <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>

              {profileOpen && (
                <div className="glass-panel absolute right-0 top-full mt-3 w-60 rounded-2xl p-2 shadow-2xl">
                  <div className="border-b border-slate-200 px-3 py-2 dark:border-white/10">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {currentUser.fullName}
                    </p>
                    <p className="font-mono text-[11px] uppercase text-electric-600 dark:text-neon-400">
                      Role: {currentUser.role}
                    </p>
                  </div>
                  <div className="mt-1 space-y-1">
                    <Link
                      to="/dashboard/student"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Student Dashboard
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/dashboard/admin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-cyan-700 hover:bg-cyan-500/10 dark:text-neon-400"
                      >
                        <ShieldAlert className="h-4 w-4" />
                        Admin Portal
                      </Link>
                    )}
                    {currentUser.role === 'superadmin' && (
                      <Link
                        to="/dashboard/superadmin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-violet-700 hover:bg-violet-500/10 dark:text-violet-300"
                      >
                        <Sparkles className="h-4 w-4" />
                        Super Admin Console
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setProfileOpen(false);
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/recruitment">
                <Button variant="primary" size="sm">
                  Join Society
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="rounded-xl p-2 text-slate-700 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-[#0B0E17]/95 lg:hidden">
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'Guilds (9)', to: '/domains' },
              { label: 'Events', to: '/events' },
              { label: 'Projects', to: '/projects' },
              { label: 'Our Team', to: '/team' },
              { label: 'Resources', to: '/resources' },
              { label: 'Community', to: '/community' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'Achievements', to: '/achievements' },
              { label: 'Verify Cert', to: '/verify-certificate' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3 py-2 text-xs font-medium transition',
                    isActive
                      ? 'bg-electric-500/15 text-electric-600 dark:text-neon-400'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
            {!currentUser ? (
              <>
                <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button variant="outline" className="w-full" size="sm">
                    Login
                  </Button>
                </Link>
                <Link to="/recruitment" className="flex-1" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" className="w-full" size="sm">
                    Join Society
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard/student"
                  className="flex-1"
                  onClick={() => setMobileOpen(false)}
                >
                  <Button variant="secondary" className="w-full" size="sm">
                    Student Dashboard
                  </Button>
                </Link>
                {isAdmin && (
                  <Link
                    to="/dashboard/admin"
                    className="flex-1"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Button variant="primary" className="w-full" size="sm">
                      Admin Portal
                    </Button>
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
