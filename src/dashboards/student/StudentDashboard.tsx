import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  LayoutDashboard,
  UserCircle2,
  Cpu,
  Calendar,
  FolderGit2,
  PlusCircle,
  BookOpen,
  FileBadge2,
  Award,
  Trophy,
  MessageSquare,
  Bell,
  Settings,
  CheckCircle2,
  Circle,
  ExternalLink,
  CheckCheck,
  Bookmark,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import { DashboardLayout, type SidebarNavItem } from '@/layouts/DashboardLayout';
import { DigitalMembershipCard } from './DigitalMembershipCard';
import { useEcosystem } from '@/context/EcosystemContext';
import { CAREER_ROADMAPS } from '@/data/resources';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { EmptyState } from '@/components/ui/StateViews';
import { cn, formatDate } from '@/utils/cn';
import type { ProjectCategory } from '@/types';

const projectSubmitSchema = z.object({
  title: z.string().min(4, 'Project title must be at least 4 characters'),
  category: z.enum([
    'Artificial Intelligence',
    'Machine Learning',
    'Web Development',
    'App Development',
    'Robotics',
    'Data Science',
    'Cybersecurity',
    'Open Source',
  ]),
  shortDescription: z.string().min(15, 'Short summary must be at least 15 characters'),
  overview: z.string().min(20, 'Overview must be at least 20 characters'),
  problemStatement: z.string().min(10, 'Problem statement is required'),
  proposedSolution: z.string().min(10, 'Proposed solution is required'),
  architecture: z.string().min(10, 'Architecture summary is required'),
  techStack: z.string().min(2, 'Enter comma-separated technologies'),
  teamMembers: z.string().min(2, 'List team members'),
  githubUrl: z.string().url('Valid GitHub repository URL required'),
  liveDemoUrl: z.string().optional(),
  documentationSummary: z.string().optional(),
});

type ProjectSubmitValues = z.infer<typeof projectSubmitSchema>;

export const StudentDashboard: React.FC = () => {
  const {
    websiteConfig,
    currentUser,
    updateCurrentUserProfile,
    domains,
    events,
    eventRegistrations,
    cancelEventRegistration,
    projects,
    bookmarkedProjectIds,
    toggleProjectBookmark,
    submitProject,
    roadmapProgress,
    toggleRoadmapStep,
    certificates,
    achievements,
    leaderboard,
    announcements,
    communityPosts,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    visitorPrefs,
    updateVisitorPrefs,
  } = useEcosystem();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'overview';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t) setActiveTab(t);
  }, [searchParams]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  // Profile edit local state
  const [profileName, setProfileName] = useState(currentUser?.fullName ?? '');
  const [profileDept, setProfileDept] = useState(currentUser?.department ?? '');
  const [profileYear, setProfileYear] = useState(currentUser?.academicYear ?? '');
  const [profileBio, setProfileBio] = useState(currentUser?.bio ?? '');
  const [profileSkills, setProfileSkills] = useState(currentUser?.skills.join(', ') ?? '');
  const [profileGithub, setProfileGithub] = useState(currentUser?.socialLinks.github ?? '');
  const [profileLinkedin, setProfileLinkedin] = useState(currentUser?.socialLinks.linkedin ?? '');

  useEffect(() => {
    if (!currentUser) return;
    setProfileName(currentUser.fullName);
    setProfileDept(currentUser.department);
    setProfileYear(currentUser.academicYear);
    setProfileBio(currentUser.bio);
    setProfileSkills(currentUser.skills.join(', '));
    setProfileGithub(currentUser.socialLinks.github ?? '');
    setProfileLinkedin(currentUser.socialLinks.linkedin ?? '');
  }, [currentUser]);

  const {
    register: regProject,
    handleSubmit: handleProjectSubmit,
    reset: resetProjectForm,
    formState: { errors: projectErrors },
  } = useForm<ProjectSubmitValues>({
    resolver: zodResolver(projectSubmitSchema),
    defaultValues: {
      category: 'Artificial Intelligence',
      teamMembers: currentUser?.fullName ?? '',
    },
  });

  if (!currentUser) return null;

  const myEventRegs = eventRegistrations.filter(
    (r) => r.userId === currentUser.id || r.userEmail === currentUser.email
  );
  const myProjects = projects.filter((p) => p.submittedByUserId === currentUser.id);
  const myCertificates = certificates.filter(
    (c) =>
      c.recipientUserId === currentUser.id ||
      c.recipientName.toLowerCase().includes(currentUser.fullName.toLowerCase())
  );

  const completedSteps = roadmapProgress[currentUser.id] ?? [];
  const totalRoadmapSteps = CAREER_ROADMAPS.reduce((acc, rm) => acc + rm.steps.length, 0);
  const learningPct = Math.round((completedSteps.length / Math.max(1, totalRoadmapSteps)) * 100);

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const profileChecks = [
    Boolean(currentUser.fullName),
    Boolean(currentUser.department),
    Boolean(currentUser.bio),
    currentUser.skills.length > 0,
    Boolean(currentUser.socialLinks.github),
    Boolean(currentUser.socialLinks.linkedin),
  ];
  const profileCompletion = Math.round(
    (profileChecks.filter(Boolean).length / profileChecks.length) * 100
  );

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'profile', label: 'My Profile', icon: UserCircle2 },
    { id: 'domains', label: 'My Domains', icon: Cpu, badge: currentUser.domains.length },
    { id: 'events', label: 'My Events', icon: Calendar, badge: myEventRegs.length },
    { id: 'projects', label: 'My Projects', icon: FolderGit2, badge: myProjects.length },
    { id: 'submit-project', label: 'Project Submission', icon: PlusCircle },
    { id: 'learning', label: 'Learning Hub', icon: BookOpen },
    { id: 'certificates', label: 'My Certificates', icon: FileBadge2, badge: myCertificates.length },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'community', label: 'Community', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs || undefined },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const onProjectSubmit = (data: ProjectSubmitValues) => {
    submitProject({
      title: data.title,
      category: data.category as ProjectCategory,
      shortDescription: data.shortDescription,
      overview: data.overview,
      problemStatement: data.problemStatement,
      proposedSolution: data.proposedSolution,
      architecture: data.architecture,
      features: ['Submitted via Student Portal', 'Pending technical guild review'],
      techStack: data.techStack
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      thumbnail:
        'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=80',
      screenshots: [],
      developers: data.teamMembers
        .split(',')
        .map((name) => ({
          name: name.trim(),
          role: 'Contributor',
          avatar: currentUser.avatar,
        }))
        .filter((d) => d.name),
      githubUrl: data.githubUrl,
      liveDemoUrl: data.liveDemoUrl || undefined,
      documentationSummary: data.documentationSummary || undefined,
    });
    resetProjectForm();
    handleTabChange('projects');
  };

  return (
    <DashboardLayout
      title="Student Member Workspace"
      roleLabel={`Student · ${currentUser.membershipStatus}`}
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={handleTabChange}
    >
      {/* 1. OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Executive Hero Command Strip */}
          <SpotlightCard className="p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="cyan" className="font-mono">
                    {websiteConfig.shortName} · MEMBER CONSOLE
                  </Badge>
                  <Badge tone="emerald">
                    <Sparkles className="h-3 w-3" /> {currentUser.points.toLocaleString()} XP
                  </Badge>
                </div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  Welcome back, {currentUser.fullName}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Primary Guild:{' '}
                  <span className="font-semibold text-electric-600 dark:text-neon-400">
                    {currentUser.primaryDomain}
                  </span>{' '}
                  · {currentUser.department} ({currentUser.academicYear})
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleTabChange('submit-project')}
                  >
                    <PlusCircle className="h-3.5 w-3.5" /> Submit Project
                  </Button>
                  <Link to="/events">
                    <Button variant="outline" size="sm">
                      Browse Events <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                  <Button variant="ghost" size="sm" onClick={() => handleTabChange('learning')}>
                    Continue Roadmap ({learningPct}%)
                  </Button>
                </div>
              </div>

              {/* Circular Completion Ring */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <div className="relative h-16 w-16 flex-shrink-0">
                  <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="5"
                      className="text-slate-200 dark:text-white/10"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="26"
                      fill="none"
                      stroke="url(#profileRingGrad)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={163.36}
                      strokeDashoffset={163.36 - (163.36 * profileCompletion) / 100}
                    />
                    <defs>
                      <linearGradient id="profileRingGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#22D3EE" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-slate-900 dark:text-white">
                    {profileCompletion}%
                  </span>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Profile Readiness
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-900 dark:text-white">
                    {profileCompletion === 100 ? 'Complete Profile' : 'Add links to reach 100%'}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleTabChange('profile')}
                    className="mt-1 text-[11px] font-semibold text-electric-600 hover:underline dark:text-neon-400"
                  >
                    Edit Profile →
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* KPI Spotlight Grid */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              {
                label: 'Membership',
                value: currentUser.membershipStatus,
                sub: currentUser.membershipId,
                icon: ShieldCheck,
                tab: 'profile',
              },
              {
                label: 'Registered Events',
                value: myEventRegs.filter((r) => r.status !== 'Cancelled').length,
                sub: 'Upcoming & past',
                icon: Calendar,
                tab: 'events',
              },
              {
                label: 'My Projects',
                value: myProjects.length,
                sub: `${bookmarkedProjectIds.length} in Vault`,
                icon: FolderGit2,
                tab: 'projects',
              },
              {
                label: 'Roadmap Progress',
                value: `${learningPct}%`,
                sub: `${completedSteps.length}/${totalRoadmapSteps} milestones`,
                icon: BookOpen,
                tab: 'learning',
              },
            ].map((kpi) => (
              <SpotlightCard
                key={kpi.label}
                onClick={() => handleTabChange(kpi.tab)}
                className="cursor-pointer p-5 transition hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {kpi.label}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-500/10 text-electric-600 dark:text-neon-400">
                    <kpi.icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="mt-3 font-heading text-2xl font-bold text-slate-900 dark:text-white">
                  {kpi.value}
                </p>
                <p className="mt-1 truncate font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {kpi.sub}
                </p>
              </SpotlightCard>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <section className="glass-card p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    Society Announcements
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Live Feed
                  </span>
                </div>
                <div className="mt-4 divide-y divide-slate-200/80 dark:divide-white/[0.07]">
                  {announcements.map((ann) => (
                    <div key={ann.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {ann.title}
                        </span>
                        <Badge tone="blue">{ann.category}</Badge>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {ann.message}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="glass-card p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    Unlocked Badges
                  </h3>
                  <Button variant="ghost" size="sm" onClick={() => handleTabChange('achievements')}>
                    View All →
                  </Button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {achievements
                    .filter((a) => a.unlocked)
                    .map((badge) => (
                      <Badge key={badge.id} tone="emerald">
                        {badge.title} (+{badge.points})
                      </Badge>
                    ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-5">
              <DigitalMembershipCard
                user={currentUser}
                societyName={websiteConfig.societyName}
                shortName={websiteConfig.shortName}
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. MY PROFILE */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateCurrentUserProfile({
                fullName: profileName,
                department: profileDept,
                academicYear: profileYear,
                bio: profileBio,
                skills: profileSkills
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean),
                socialLinks: {
                  ...currentUser.socialLinks,
                  github: profileGithub,
                  linkedin: profileLinkedin,
                },
              });
            }}
            className="glass-card space-y-4 p-6 lg:col-span-7"
          >
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Edit Member Profile
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Full Name
                </label>
                <input
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Department
                </label>
                <input
                  value={profileDept}
                  onChange={(e) => setProfileDept(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Academic Year
                </label>
                <input
                  value={profileYear}
                  onChange={(e) => setProfileYear(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Student ID
                </label>
                <input
                  value={currentUser.studentId}
                  disabled
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3 py-2 text-sm opacity-75 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-300"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Biography
              </label>
              <textarea
                rows={3}
                value={profileBio}
                onChange={(e) => setProfileBio(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Skills (comma separated)
              </label>
              <input
                value={profileSkills}
                onChange={(e) => setProfileSkills(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  GitHub URL
                </label>
                <input
                  value={profileGithub}
                  onChange={(e) => setProfileGithub(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  LinkedIn URL
                </label>
                <input
                  value={profileLinkedin}
                  onChange={(e) => setProfileLinkedin(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
            </div>
            <Button type="submit" variant="primary">
              Save Profile Changes
            </Button>
          </form>

          <div className="lg:col-span-5">
            <DigitalMembershipCard
              user={currentUser}
              societyName={websiteConfig.societyName}
              shortName={websiteConfig.shortName}
            />
          </div>
        </div>
      )}

      {/* 3. MY DOMAINS */}
      {activeTab === 'domains' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {domains.map((dom) => {
            const joined = currentUser.domains.includes(dom.name);
            return (
              <div key={dom.id} className="glass-card flex flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {dom.name}
                  </h3>
                  <Badge tone={joined ? 'emerald' : 'neutral'}>
                    {joined ? 'Joined' : 'Available'}
                  </Badge>
                </div>
                <p className="mt-2 flex-1 text-xs text-slate-600 dark:text-slate-400">
                  {dom.tagline}
                </p>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
                  <Link
                    to={`/domains/${dom.slug}`}
                    className="text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
                  >
                    Open Track →
                  </Link>
                  <Button
                    variant={joined ? 'outline' : 'primary'}
                    size="sm"
                    onClick={() => {
                      const next = joined
                        ? currentUser.domains.filter((d) => d !== dom.name)
                        : [...currentUser.domains, dom.name];
                      updateCurrentUserProfile({ domains: next });
                    }}
                  >
                    {joined ? 'Leave Guild' : 'Join Guild'}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. MY EVENTS */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Registered Events & History
            </h2>
            <Link to="/events">
              <Button variant="outline" size="sm">
                Browse Events
              </Button>
            </Link>
          </div>
          {myEventRegs.length === 0 ? (
            <EmptyState
              title="No event registrations yet"
              description="Register for upcoming workshops and hackathons to track participation here."
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {myEventRegs.map((reg) => {
                const evt = events.find((e) => e.id === reg.eventId);
                if (!evt) return null;
                return (
                  <div key={reg.id} className="glass-card p-5">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone={reg.status === 'Confirmed' ? 'emerald' : reg.status === 'Attended' ? 'cyan' : 'neutral'}>
                        {reg.status}
                      </Badge>
                      <span className="text-xs text-slate-500">{formatDate(evt.date)}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
                      {evt.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {evt.time} · {evt.venue}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <Link to={`/events/${evt.slug}`}>
                        <Button variant="secondary" size="sm">
                          View Event
                        </Button>
                      </Link>
                      {reg.status === 'Confirmed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => cancelEventRegistration(evt.id)}
                        >
                          Cancel Seat
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5. MY PROJECTS */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              My Project Submissions
            </h2>
            <Button variant="primary" size="sm" onClick={() => handleTabChange('submit-project')}>
              <PlusCircle className="h-4 w-4" /> Submit New Project
            </Button>
          </div>
          {myProjects.length === 0 ? (
            <EmptyState
              title="No submitted projects"
              description="Submit your campus or open-source project for guild review and showcase publication."
              actionLabel="Submit Project"
              onAction={() => handleTabChange('submit-project')}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {myProjects.map((prj) => (
                <div key={prj.id} className="glass-card p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="blue">{prj.category}</Badge>
                    <Badge
                      tone={
                        prj.status === 'Published' || prj.status === 'Approved'
                          ? 'emerald'
                          : prj.status === 'Rejected'
                          ? 'rose'
                          : 'amber'
                      }
                    >
                      {prj.status}
                    </Badge>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {prj.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    {prj.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-xs">
                    <a
                      href={prj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-electric-600 hover:underline dark:text-neon-400"
                    >
                      GitHub ↗
                    </a>
                    {(prj.status === 'Published' || prj.status === 'Approved') && (
                      <Link
                        to={`/projects/${prj.slug}`}
                        className="font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                      >
                        View in Public Showcase →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Saved Project Vault */}
          <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
                <Bookmark className="h-5 w-5 text-electric-500 dark:text-neon-400" />
                Saved Project Vault ({bookmarkedProjectIds.length})
              </h3>
              <Link to="/projects">
                <Button variant="outline" size="sm">
                  Explore Showcase
                </Button>
              </Link>
            </div>
            {bookmarkedProjectIds.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Bookmark projects from the Project Showcase to curate your personal reference vault.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {projects
                  .filter((p) => bookmarkedProjectIds.includes(p.id))
                  .map((saved) => (
                    <div key={saved.id} className="glass-card flex items-start justify-between gap-3 p-4">
                      <div>
                        <Badge tone="cyan" className="mb-1.5">
                          {saved.category}
                        </Badge>
                        <Link
                          to={`/projects/${saved.slug}`}
                          className="block font-heading text-sm font-bold text-slate-900 hover:underline dark:text-white"
                        >
                          {saved.title}
                        </Link>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                          {saved.shortDescription}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleProjectBookmark(saved.id)}
                        aria-label={`Remove ${saved.title} from vault`}
                        className="rounded-lg p-1.5 text-electric-600 hover:bg-electric-500/10 dark:text-neon-400"
                      >
                        <Bookmark className="h-4 w-4" fill="currentColor" />
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. PROJECT SUBMISSION */}
      {activeTab === 'submit-project' && (
        <section className="glass-card max-w-3xl p-6 sm:p-8">
          <Badge tone="amber" className="mb-2">
            Workflow: Submitted → Under Review → Approved / Rejected → Published
          </Badge>
          <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            Submit Project to Showcase
          </h2>
          <form onSubmit={handleProjectSubmit(onProjectSubmit)} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Project Title *
                </label>
                <input
                  {...regProject('title')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
                {projectErrors.title && (
                  <p className="mt-1 text-xs text-rose-500">{projectErrors.title.message}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Domain Category *
                </label>
                <select
                  {...regProject('category')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                >
                  {[
                    'Artificial Intelligence',
                    'Machine Learning',
                    'Web Development',
                    'App Development',
                    'Robotics',
                    'Data Science',
                    'Cybersecurity',
                    'Open Source',
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Short Description *
              </label>
              <input
                {...regProject('shortDescription')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {projectErrors.shortDescription && (
                <p className="mt-1 text-xs text-rose-500">
                  {projectErrors.shortDescription.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Overview *
              </label>
              <textarea
                rows={3}
                {...regProject('overview')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Problem Statement *
                </label>
                <textarea
                  rows={2}
                  {...regProject('problemStatement')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Proposed Solution *
                </label>
                <textarea
                  rows={2}
                  {...regProject('proposedSolution')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Architecture & Stack *
              </label>
              <input
                {...regProject('architecture')}
                placeholder="e.g. React + FastAPI + Qdrant"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Technology Stack (comma separated) *
                </label>
                <input
                  {...regProject('techStack')}
                  placeholder="React, TypeScript, PyTorch"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Team Members (comma separated) *
                </label>
                <input
                  {...regProject('teamMembers')}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  GitHub Repository URL *
                </label>
                <input
                  {...regProject('githubUrl')}
                  placeholder="https://github.com/..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
                {projectErrors.githubUrl && (
                  <p className="mt-1 text-xs text-rose-500">{projectErrors.githubUrl.message}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Live Demo URL (optional)
                </label>
                <input
                  {...regProject('liveDemoUrl')}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Documentation Notes
              </label>
              <input
                {...regProject('documentationSummary')}
                placeholder="Setup guide or README highlights"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <Button type="submit" variant="primary" size="lg">
              Submit Project for Review
            </Button>
          </form>
        </section>
      )}

      {/* 7. LEARNING HUB */}
      {activeTab === 'learning' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              My Learning Roadmaps ({learningPct}% overall)
            </h2>
            <Link to="/resources">
              <Button variant="outline" size="sm">
                Full Learning Hub
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CAREER_ROADMAPS.map((rm) => (
              <div key={rm.id} className="glass-card p-5">
                <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {rm.roleTitle}
                </h3>
                <div className="mt-3 space-y-2">
                  {rm.steps.map((step) => {
                    const done = completedSteps.includes(step.id);
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => toggleRoadmapStep(step.id)}
                        className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2 text-left text-xs dark:border-white/10"
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-400" />
                        )}
                        <span className={cn(done && 'line-through opacity-75')}>
                          {step.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. MY CERTIFICATES */}
      {activeTab === 'certificates' && (
        <div className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            My Verified Certificates (Demo)
          </h2>
          {myCertificates.length === 0 ? (
            <EmptyState
              title="No certificates issued yet"
              description="Complete hackathons, workshops, or fellowships to earn verifiable ADS credentials."
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {myCertificates.map((cert) => (
                <div key={cert.id} className="glass-card p-5">
                  <div className="flex items-center justify-between">
                    <Badge tone="emerald">{cert.status}</Badge>
                    <span className="font-mono text-xs text-electric-600 dark:text-neon-400">
                      {cert.certificateId}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {cert.eventOrProgram} · Issued {formatDate(cert.issueDate)}
                  </p>
                  <div className="mt-4">
                    <Link
                      to="/verify-certificate"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
                    >
                      Open Verification Page <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 9. ACHIEVEMENTS */}
      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={cn('glass-card p-5', !ach.unlocked && 'opacity-65')}
            >
              <div className="flex items-center justify-between">
                <Badge tone={ach.unlocked ? 'emerald' : 'neutral'}>
                  {ach.unlocked ? 'Unlocked' : 'Locked'}
                </Badge>
                <span className="font-mono text-xs font-bold text-electric-600 dark:text-neon-400">
                  +{ach.points} pts
                </span>
              </div>
              <h3 className="mt-3 font-heading text-base font-bold text-slate-900 dark:text-white">
                {ach.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 10. LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="glass-card overflow-x-auto p-6">
          <h2 className="mb-4 font-heading text-xl font-bold text-slate-900 dark:text-white">
            Society Participation Leaderboard (Demo)
          </h2>
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-white/10">
                <th className="py-2">Rank</th>
                <th className="py-2">Member</th>
                <th className="py-2">Guild</th>
                <th className="py-2 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
              {leaderboard.map((row) => (
                <tr key={row.userId}>
                  <td className="py-3 font-heading font-bold">#{row.rank}</td>
                  <td className="py-3 font-medium text-slate-900 dark:text-white">{row.name}</td>
                  <td className="py-3 text-xs text-slate-500">{row.domain}</td>
                  <td className="py-3 text-right font-mono font-bold text-electric-600 dark:text-neon-400">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 11. COMMUNITY */}
      {activeTab === 'community' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Recent Community Threads
            </h2>
            <Link to="/community">
              <Button variant="primary" size="sm">
                Open Full Community Board
              </Button>
            </Link>
          </div>
          {communityPosts.slice(0, 4).map((post) => (
            <div key={post.id} className="glass-card p-5">
              <Badge tone="blue" className="mb-2">
                {post.category}
              </Badge>
              <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                {post.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{post.content}</p>
            </div>
          ))}
        </div>
      )}

      {/* 12. NOTIFICATIONS */}
      {activeTab === 'notifications' && (
        <div className="glass-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Notification Center
            </h2>
            <Button variant="outline" size="sm" onClick={markAllNotificationsRead}>
              <CheckCheck className="h-4 w-4" /> Mark All Read
            </Button>
          </div>
          <div className="space-y-3">
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={cn(
                  'cursor-pointer rounded-xl border p-4 transition',
                  n.read
                    ? 'border-slate-200 opacity-75 dark:border-white/10'
                    : 'border-electric-500/40 bg-electric-500/10'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {n.title}
                  </span>
                  <span className="text-xs text-slate-500">{n.createdAt}</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 13. SETTINGS */}
      {activeTab === 'settings' && (
        <div className="glass-card max-w-2xl space-y-4 p-6">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Personal Interface Preferences
          </h2>
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-white/10">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Theme Mode</p>
              <p className="text-xs text-slate-500">Switch between Dark Futuristic and Minimal Light</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                updateVisitorPrefs({
                  themeMode: visitorPrefs.themeMode === 'dark' ? 'light' : 'dark',
                })
              }
            >
              {visitorPrefs.themeMode === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </Button>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 dark:border-white/10">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Reduced Motion</p>
              <p className="text-xs text-slate-500">Minimize animations across the dashboard</p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => updateVisitorPrefs({ reducedMotion: !visitorPrefs.reducedMotion })}
            >
              {visitorPrefs.reducedMotion ? 'Enabled' : 'Disabled'}
            </Button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
