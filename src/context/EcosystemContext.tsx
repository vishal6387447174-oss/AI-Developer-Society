import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  configService,
  memberService,
  domainService,
  eventService,
  projectService,
  teamService,
  resourceService,
  recruitmentService,
  certificateService,
  announcementService,
  communityService,
  mediaAndExtrasService,
  sessionService,
} from '@/services/ecosystemService';
import type {
  WebsiteConfig,
  VisitorPreferences,
  User,
  UserRole,
  TechnicalDomain,
  SocietyEvent,
  EventRegistration,
  ProjectItem,
  ProjectReviewStatus,
  TeamMember,
  LearningResource,
  CommunityPost,
  CertificateRecord,
  GalleryItem,
  Announcement,
  NotificationItem,
  AchievementBadge,
  LeaderboardEntry,
  Testimonial,
  RecruitmentOpening,
  RecruitmentApplication,
  RecruitmentStatus,
  AuditLogEntry,
  AccentPreset,
} from '@/types';
import { STANDARD_ADMIN_PERMISSIONS, ALL_ADMIN_PERMISSIONS } from '@/data/users';
import { playUiTone } from '@/utils/soundFx';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}

interface EcosystemContextValue {
  // Config & Preferences
  websiteConfig: WebsiteConfig;
  updateWebsiteConfig: (next: WebsiteConfig, logAction?: string) => void;
  resetWebsiteConfig: () => void;
  visitorPrefs: VisitorPreferences;
  updateVisitorPrefs: (partial: Partial<VisitorPreferences>) => void;
  effectiveAnimationsEnabled: boolean;
  effectiveParticlesEnabled: boolean;

  // Auth & Demo Session
  currentUser: User | null;
  loginDemoAccount: (role: UserRole) => void;
  loginWithCredentials: (email: string, password: string) => { ok: boolean; error?: string };
  registerStudentAccount: (payload: {
    fullName: string;
    email: string;
    studentId: string;
    department: string;
    academicYear: string;
  }) => { ok: boolean; error?: string };
  logout: () => void;
  updateCurrentUserProfile: (partial: Partial<User>) => void;

  // Domain Data
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  domains: TechnicalDomain[];
  setDomains: React.Dispatch<React.SetStateAction<TechnicalDomain[]>>;
  events: SocietyEvent[];
  setEvents: React.Dispatch<React.SetStateAction<SocietyEvent[]>>;
  eventRegistrations: EventRegistration[];
  registerForEvent: (eventId: string, overrideUser?: { name: string; email: string; department: string }) => void;
  cancelEventRegistration: (eventId: string) => void;
  projects: ProjectItem[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectItem[]>>;
  bookmarkedProjectIds: string[];
  toggleProjectBookmark: (projectId: string) => void;
  submitProject: (project: Omit<ProjectItem, 'id' | 'slug' | 'status' | 'featured' | 'submittedByUserId' | 'submittedAt' | 'stars'>) => void;
  updateProjectStatus: (projectId: string, status: ProjectReviewStatus, featured?: boolean) => void;
  teamMembers: TeamMember[];
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  resources: LearningResource[];
  setResources: React.Dispatch<React.SetStateAction<LearningResource[]>>;
  roadmapProgress: Record<string, string[]>;
  toggleRoadmapStep: (stepId: string) => void;
  recruitmentOpenings: RecruitmentOpening[];
  recruitmentApplications: RecruitmentApplication[];
  submitRecruitmentApplication: (
    app: Omit<RecruitmentApplication, 'id' | 'status' | 'submittedAt' | 'userId'>
  ) => void;
  updateRecruitmentApplication: (
    id: string,
    updates: { status?: RecruitmentStatus; internalNotes?: string; interviewDate?: string }
  ) => void;
  certificates: CertificateRecord[];
  issueCertificate: (cert: Omit<CertificateRecord, 'id'>) => void;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  announcements: Announcement[];
  addAnnouncement: (ann: Omit<Announcement, 'id' | 'publishedAt'>) => void;
  communityPosts: CommunityPost[];
  addCommunityPost: (post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>) => void;
  toggleLikePost: (postId: string) => void;
  addCommentToPost: (postId: string, content: string) => void;
  reportCommunityPost: (postId: string, reason: string) => void;
  deleteCommunityPost: (postId: string) => void;
  notifications: NotificationItem[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  achievements: AchievementBadge[];
  leaderboard: LeaderboardEntry[];
  testimonials: Testimonial[];
  auditLogs: AuditLogEntry[];
  addAuditLog: (action: string, target: string, severity?: AuditLogEntry['severity']) => void;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (title: string, description?: string, variant?: ToastMessage['variant']) => void;
  dismissToast: (id: string) => void;
}

interface PaletteTokens {
  primary: string;
  secondary: string;
  tertiary: string;
  darkBg: string;
  darkCard: string;
  darkElevated: string;
  darkBorder?: string;
  lightBg?: string;
  lightBorder?: string;
}

const ACCENT_PALETTES: Record<AccentPreset, PaletteTokens> = {
  electric: {
    primary: '59 130 246',
    secondary: '34 211 238',
    tertiary: '139 92 246',
    darkBg: '#05060a',
    darkCard: 'rgba(13, 17, 28, 0.74)',
    darkElevated: '#0b0e17',
    darkBorder: 'rgba(255, 255, 255, 0.08)',
  },
  nordic: {
    primary: '59 130 246',
    secondary: '6 182 212',
    tertiary: '129 140 248',
    darkBg: '#070b14',
    darkCard: 'rgba(15, 23, 42, 0.78)',
    darkElevated: '#0c1324',
    darkBorder: 'rgba(148, 163, 184, 0.16)',
    lightBg: '#f1f5f9',
    lightBorder: 'rgba(15, 23, 42, 0.12)',
  },
  zinc: {
    primary: '14 165 233',
    secondary: '34 211 238',
    tertiary: '161 161 170',
    darkBg: '#09090b',
    darkCard: 'rgba(24, 24, 27, 0.84)',
    darkElevated: '#0f0f12',
    darkBorder: 'rgba(255, 255, 255, 0.12)',
    lightBg: '#fafafa',
  },
  sapphire: {
    primary: '99 91 255',
    secondary: '0 212 255',
    tertiary: '129 140 248',
    darkBg: '#0a101f',
    darkCard: 'rgba(22, 32, 54, 0.84)',
    darkElevated: '#0f172a',
    darkBorder: 'rgba(148, 163, 184, 0.16)',
    lightBg: '#f6f9fc',
  },
  indigo: {
    primary: '99 102 241',
    secondary: '56 189 248',
    tertiary: '165 180 252',
    darkBg: '#090d18',
    darkCard: 'rgba(16, 22, 38, 0.76)',
    darkElevated: '#101626',
  },
  emerald: {
    primary: '16 185 129',
    secondary: '34 211 238',
    tertiary: '59 130 246',
    darkBg: '#070b0e',
    darkCard: 'rgba(15, 23, 30, 0.78)',
    darkElevated: '#0f171e',
  },
  gold: {
    primary: '56 189 248',
    secondary: '245 158 11',
    tertiary: '167 139 250',
    darkBg: '#0a0c12',
    darkCard: 'rgba(19, 23, 34, 0.78)',
    darkElevated: '#131722',
  },
  cyan: {
    primary: '6 182 212',
    secondary: '59 130 246',
    tertiary: '16 185 129',
    darkBg: '#080b16',
    darkCard: 'rgba(17, 24, 43, 0.72)',
    darkElevated: '#0b1020',
  },
  violet: {
    primary: '139 92 246',
    secondary: '236 72 153',
    tertiary: '59 130 246',
    darkBg: '#090915',
    darkCard: 'rgba(20, 18, 41, 0.74)',
    darkElevated: '#111026',
  },
};

const EcosystemContext = createContext<EcosystemContextValue | null>(null);

export const EcosystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [websiteConfig, setWebsiteConfig] = useState<WebsiteConfig>(() =>
    configService.getWebsiteConfig()
  );
  const [visitorPrefs, setVisitorPrefs] = useState<VisitorPreferences>(() =>
    configService.getVisitorPreferences()
  );

  const [users, setUsers] = useState<User[]>(() => memberService.getAll());
  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    sessionService.getCurrentUserId()
  );

  const [domains, setDomains] = useState<TechnicalDomain[]>(() => domainService.getAll());
  const [events, setEvents] = useState<SocietyEvent[]>(() => eventService.getAll());
  const [eventRegistrations, setEventRegistrations] = useState<EventRegistration[]>(() =>
    eventService.getRegistrations()
  );
  const [projects, setProjects] = useState<ProjectItem[]>(() => projectService.getAll());
  const [bookmarksMap, setBookmarksMap] = useState<Record<string, string[]>>(() =>
    projectService.getBookmarks()
  );
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => teamService.getAll());
  const [resources, setResources] = useState<LearningResource[]>(() => resourceService.getAll());
  const [roadmapProgress, setRoadmapProgress] = useState<Record<string, string[]>>(() =>
    resourceService.getRoadmapProgress()
  );
  const [recruitmentOpenings] = useState<RecruitmentOpening[]>(() =>
    recruitmentService.getOpenings()
  );
  const [recruitmentApplications, setRecruitmentApplications] = useState<RecruitmentApplication[]>(
    () => recruitmentService.getApplications()
  );
  const [certificates, setCertificates] = useState<CertificateRecord[]>(() =>
    certificateService.getAll()
  );
  const [gallery, setGallery] = useState<GalleryItem[]>(() => mediaAndExtrasService.getGallery());
  const [announcements, setAnnouncements] = useState<Announcement[]>(() =>
    announcementService.getAll()
  );
  const [communityPosts, setCommunityPosts] = useState<CommunityPost[]>(() =>
    communityService.getPosts()
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    mediaAndExtrasService.getNotifications()
  );
  const [achievements] = useState<AchievementBadge[]>(() =>
    mediaAndExtrasService.getAchievements()
  );
  const [leaderboard] = useState<LeaderboardEntry[]>(() =>
    mediaAndExtrasService.getLeaderboard()
  );
  const [testimonials] = useState<Testimonial[]>(() => mediaAndExtrasService.getTestimonials());
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(() =>
    mediaAndExtrasService.getAuditLogs()
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const currentUser = users.find((u) => u.id === currentUserId) ?? null;

  // Apply theme mode, accent tokens, reduced motion, and layout density to DOM
  useEffect(() => {
    const root = document.documentElement;
    const mode = visitorPrefs.themeMode;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const accent = ACCENT_PALETTES[visitorPrefs.accentColor] || ACCENT_PALETTES.electric;
    root.style.setProperty('--color-accent-primary', accent.primary);
    root.style.setProperty('--color-accent-secondary', accent.secondary);
    root.style.setProperty('--color-accent-tertiary', accent.tertiary);

    if (mode === 'dark') {
      root.style.setProperty('--surface-bg', accent.darkBg);
      root.style.setProperty('--surface-card', accent.darkCard);
      root.style.setProperty('--surface-elevated', accent.darkElevated);
      root.style.setProperty('--surface-nav', `color-mix(in srgb, ${accent.darkElevated} 78%, transparent)`);
      root.style.setProperty('--surface-nav-scrolled', `color-mix(in srgb, ${accent.darkElevated} 92%, transparent)`);
      root.style.setProperty('--border-subtle', accent.darkBorder ?? 'rgba(255, 255, 255, 0.08)');
    } else {
      root.style.setProperty('--surface-bg', accent.lightBg ?? '#f8fafc');
      root.style.setProperty('--surface-card', 'rgba(255, 255, 255, 0.92)');
      root.style.setProperty('--surface-elevated', '#ffffff');
      root.style.setProperty('--surface-nav', 'rgba(255, 255, 255, 0.78)');
      root.style.setProperty('--surface-nav-scrolled', 'rgba(255, 255, 255, 0.94)');
      root.style.setProperty('--border-subtle', accent.lightBorder ?? 'rgba(15, 23, 42, 0.09)');
    }

    if (visitorPrefs.reducedMotion || !visitorPrefs.animationsEnabled || !websiteConfig.animations.enabled) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }

    if (visitorPrefs.layoutDensity === 'compact') {
      root.classList.add('compact-density');
    } else {
      root.classList.remove('compact-density');
    }
  }, [visitorPrefs, websiteConfig.animations.enabled]);

  // Persist slices when updated
  useEffect(() => memberService.saveAll(users), [users]);
  useEffect(() => domainService.saveAll(domains), [domains]);
  useEffect(() => eventService.saveAll(events), [events]);
  useEffect(() => eventService.saveRegistrations(eventRegistrations), [eventRegistrations]);
  useEffect(() => projectService.saveAll(projects), [projects]);
  useEffect(() => projectService.saveBookmarks(bookmarksMap), [bookmarksMap]);
  useEffect(() => teamService.saveAll(teamMembers), [teamMembers]);
  useEffect(() => resourceService.saveAll(resources), [resources]);
  useEffect(() => resourceService.saveRoadmapProgress(roadmapProgress), [roadmapProgress]);
  useEffect(() => recruitmentService.saveApplications(recruitmentApplications), [recruitmentApplications]);
  useEffect(() => certificateService.saveAll(certificates), [certificates]);
  useEffect(() => mediaAndExtrasService.saveGallery(gallery), [gallery]);
  useEffect(() => announcementService.saveAll(announcements), [announcements]);
  useEffect(() => communityService.savePosts(communityPosts), [communityPosts]);
  useEffect(() => mediaAndExtrasService.saveNotifications(notifications), [notifications]);
  useEffect(() => mediaAndExtrasService.saveAuditLogs(auditLogs), [auditLogs]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      if (variant === 'success') {
        playUiTone('success', visitorPrefs.soundEffectsEnabled);
      } else if (variant === 'info') {
        playUiTone('tap', visitorPrefs.soundEffectsEnabled);
      }
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    [visitorPrefs.soundEffectsEnabled]
  );

  const addAuditLog = useCallback(
    (action: string, target: string, severity: AuditLogEntry['severity'] = 'info') => {
      const entry: AuditLogEntry = {
        id: `aud-${Date.now()}`,
        actorName: currentUser?.fullName ?? 'System',
        actorRole: currentUser?.role ?? 'admin',
        action,
        target,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
        severity,
      };
      setAuditLogs((prev) => [entry, ...prev]);
    },
    [currentUser]
  );

  const updateWebsiteConfig = useCallback(
    (next: WebsiteConfig, logAction?: string) => {
      setWebsiteConfig(next);
      configService.saveWebsiteConfig(next);
      if (logAction) {
        addAuditLog(logAction, 'Website Configuration', 'warning');
      }
    },
    [addAuditLog]
  );

  const resetWebsiteConfig = useCallback(() => {
    const reset = configService.resetWebsiteConfig();
    setWebsiteConfig(reset);
    addAuditLog('Reset Website Appearance Studio to Defaults', 'Global Config', 'warning');
    pushToast('Appearance reset to defaults', 'All hero, theme, and section settings restored.', 'info');
  }, [addAuditLog, pushToast]);

  const updateVisitorPrefs = useCallback((partial: Partial<VisitorPreferences>) => {
    setVisitorPrefs((prev) => {
      const next = { ...prev, ...partial };
      configService.saveVisitorPreferences(next);
      playUiTone(partial.soundEffectsEnabled ? 'chime' : 'tap', next.soundEffectsEnabled);
      return next;
    });
  }, []);

  const loginDemoAccount = useCallback(
    (role: UserRole) => {
      const found = users.find((u) => u.role === role);
      if (found) {
        setCurrentUserId(found.id);
        sessionService.setCurrentUserId(found.id);
        pushToast(
          `Signed in as ${found.fullName}`,
          `Active demo role: ${role.toUpperCase()}`,
          'success'
        );
      }
    },
    [users, pushToast]
  );

  const loginWithCredentials = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      if (!password || password.length < 4) {
        return { ok: false, error: 'Please enter a valid demo password (min 4 characters).' };
      }
      const match = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!match) {
        return {
          ok: false,
          error:
            'No demo account found for that email. Use one of the quick demo role buttons or register a student account.',
        };
      }
      setCurrentUserId(match.id);
      sessionService.setCurrentUserId(match.id);
      pushToast(`Welcome back, ${match.fullName}`, `Demo session active (${match.role}).`, 'success');
      return { ok: true };
    },
    [users, pushToast]
  );

  const registerStudentAccount = useCallback(
    (payload: {
      fullName: string;
      email: string;
      studentId: string;
      department: string;
      academicYear: string;
    }): { ok: boolean; error?: string } => {
      const exists = users.some(
        (u) => u.email.toLowerCase() === payload.email.trim().toLowerCase()
      );
      if (exists) {
        return { ok: false, error: 'An account with this college email already exists.' };
      }
      // Security rule: public registration ALWAYS assigns 'student' role only.
      const newUser: User = {
        id: `usr-${Date.now()}`,
        fullName: payload.fullName.trim(),
        email: payload.email.trim(),
        studentId: payload.studentId.trim(),
        department: payload.department.trim(),
        academicYear: payload.academicYear,
        role: 'student',
        avatar:
          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
        membershipId: `ADS-MEM-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        membershipStatus: 'Active',
        primaryDomain: 'Artificial Intelligence',
        domains: ['Artificial Intelligence'],
        designation: 'Student Member',
        bio: 'New member exploring AI Developer Society guilds and open-source sprints.',
        skills: ['Python', 'Git'],
        interests: ['Artificial Intelligence'],
        points: 100,
        joinedAt: new Date().toISOString().slice(0, 10),
        socialLinks: {},
      };
      setUsers((prev) => [newUser, ...prev]);
      setCurrentUserId(newUser.id);
      sessionService.setCurrentUserId(newUser.id);
      pushToast('Demo account created!', 'Signed in as Student Member.', 'success');
      return { ok: true };
    },
    [users, pushToast]
  );

  const logout = useCallback(() => {
    setCurrentUserId(null);
    sessionService.setCurrentUserId(null);
    pushToast('Signed out', 'Your demo session has ended.', 'info');
  }, [pushToast]);

  const updateCurrentUserProfile = useCallback(
    (partial: Partial<User>) => {
      if (!currentUser) return;
      // Never allow profile self-edit to escalate role or permissions
      const { role: _ignoredRole, permissions: _ignoredPerms, ...safePartial } = partial;
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, ...safePartial } : u))
      );
      pushToast('Profile updated', 'Your member details have been saved locally.', 'success');
    },
    [currentUser, pushToast]
  );

  const registerForEvent = useCallback(
    (eventId: string, overrideUser?: { name: string; email: string; department: string }) => {
      const targetUserId = currentUser?.id ?? 'guest-demo';
      const userName = overrideUser?.name ?? currentUser?.fullName ?? 'Guest Student';
      const userEmail = overrideUser?.email ?? currentUser?.email ?? 'guest@ads.demo';
      const department = overrideUser?.department ?? currentUser?.department ?? 'Engineering';

      const already = eventRegistrations.find(
        (r) => r.eventId === eventId && r.userEmail === userEmail && r.status !== 'Cancelled'
      );
      if (already) {
        pushToast('Already registered', 'You already hold a confirmed seat for this event.', 'info');
        return;
      }

      const reg: EventRegistration = {
        id: `reg-${Date.now()}`,
        eventId,
        userId: targetUserId,
        userName,
        userEmail,
        department,
        registeredAt: new Date().toISOString(),
        status: 'Confirmed',
      };
      setEventRegistrations((prev) => [reg, ...prev]);
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e
        )
      );
      pushToast('Event registration confirmed!', 'Added to your upcoming schedule.', 'success');
    },
    [currentUser, eventRegistrations, pushToast]
  );

  const cancelEventRegistration = useCallback(
    (eventId: string) => {
      if (!currentUser) return;
      setEventRegistrations((prev) =>
        prev.map((r) =>
          r.eventId === eventId && r.userId === currentUser.id
            ? { ...r, status: 'Cancelled' }
            : r
        )
      );
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId
            ? { ...e, registeredCount: Math.max(0, e.registeredCount - 1) }
            : e
        )
      );
      pushToast('Registration cancelled', 'Your seat has been released.', 'info');
    },
    [currentUser, pushToast]
  );

  const submitProject = useCallback(
    (
      payload: Omit<
        ProjectItem,
        'id' | 'slug' | 'status' | 'featured' | 'submittedByUserId' | 'submittedAt' | 'stars'
      >
    ) => {
      const slug = payload.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const item: ProjectItem = {
        ...payload,
        id: `prj-${Date.now()}`,
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        status: 'Submitted',
        featured: false,
        submittedByUserId: currentUser?.id ?? 'usr-student-1',
        submittedAt: new Date().toISOString().slice(0, 10),
        stars: 1,
      };
      setProjects((prev) => [item, ...prev]);
      pushToast(
        'Project submitted for review',
        'Admins will review your submission before public showcase publication.',
        'success'
      );
    },
    [currentUser, pushToast]
  );

  const updateProjectStatus = useCallback(
    (projectId: string, status: ProjectReviewStatus, featured?: boolean) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? { ...p, status, featured: featured !== undefined ? featured : p.featured }
            : p
        )
      );
      addAuditLog(`Updated project status to ${status}`, projectId, 'info');
      pushToast('Project review updated', `Status changed to ${status}.`, 'success');
    },
    [addAuditLog, pushToast]
  );

  const toggleRoadmapStep = useCallback(
    (stepId: string) => {
      const uid = currentUser?.id ?? 'guest';
      setRoadmapProgress((prev) => {
        const current = prev[uid] ?? [];
        const exists = current.includes(stepId);
        const nextSteps = exists
          ? current.filter((id) => id !== stepId)
          : [...current, stepId];
        return { ...prev, [uid]: nextSteps };
      });
    },
    [currentUser]
  );

  const submitRecruitmentApplication = useCallback(
    (app: Omit<RecruitmentApplication, 'id' | 'status' | 'submittedAt' | 'userId'>) => {
      const entry: RecruitmentApplication = {
        ...app,
        id: `app-${Date.now()}`,
        userId: currentUser?.id,
        status: 'Submitted',
        submittedAt: new Date().toISOString().slice(0, 10),
      };
      setRecruitmentApplications((prev) => [entry, ...prev]);
      pushToast(
        'Application submitted!',
        'Track your status anytime inside the Recruitment Portal.',
        'success'
      );
    },
    [currentUser, pushToast]
  );

  const updateRecruitmentApplication = useCallback(
    (
      id: string,
      updates: { status?: RecruitmentStatus; internalNotes?: string; interviewDate?: string }
    ) => {
      setRecruitmentApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
      );
      addAuditLog('Updated recruitment application', id, 'info');
      pushToast('Application updated', 'Applicant status and review notes saved.', 'success');
    },
    [addAuditLog, pushToast]
  );

  const issueCertificate = useCallback(
    (cert: Omit<CertificateRecord, 'id'>) => {
      const record: CertificateRecord = {
        ...cert,
        id: `cert-${Date.now()}`,
      };
      setCertificates((prev) => [record, ...prev]);
      addAuditLog('Issued Certificate', `${cert.certificateId} (${cert.recipientName})`, 'info');
      pushToast('Certificate issued', `Verification ID: ${cert.certificateId}`, 'success');
    },
    [addAuditLog, pushToast]
  );

  const addAnnouncement = useCallback(
    (ann: Omit<Announcement, 'id' | 'publishedAt'>) => {
      const record: Announcement = {
        ...ann,
        id: `ann-${Date.now()}`,
        publishedAt: new Date().toISOString().slice(0, 10),
      };
      setAnnouncements((prev) => [record, ...prev]);
      addAuditLog('Published Announcement', ann.title, 'info');
      pushToast('Announcement published', ann.title, 'success');
    },
    [addAuditLog, pushToast]
  );

  const addCommunityPost = useCallback(
    (post: Omit<CommunityPost, 'id' | 'likes' | 'comments' | 'createdAt'>) => {
      const entry: CommunityPost = {
        ...post,
        id: `post-${Date.now()}`,
        likes: 1,
        likedByMe: true,
        comments: [],
        createdAt: new Date().toISOString(),
      };
      setCommunityPosts((prev) => [entry, ...prev]);
      pushToast('Discussion published', 'Visible to signed-in community members.', 'success');
    },
    [pushToast]
  );

  const toggleLikePost = useCallback((postId: string) => {
    setCommunityPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? Math.max(0, p.likes - 1) : p.likes + 1,
            }
          : p
      )
    );
  }, []);

  const addCommentToPost = useCallback(
    (postId: string, content: string) => {
      if (!currentUser || !content.trim()) return;
      setCommunityPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [
                  ...p.comments,
                  {
                    id: `cmt-${Date.now()}`,
                    authorId: currentUser.id,
                    authorName: currentUser.fullName,
                    authorRole: currentUser.designation,
                    authorAvatar: currentUser.avatar,
                    content: content.trim(),
                    createdAt: new Date().toISOString(),
                    likes: 0,
                  },
                ],
              }
            : p
        )
      );
      pushToast('Reply posted', undefined, 'success');
    },
    [currentUser, pushToast]
  );

  const reportCommunityPost = useCallback(
    (postId: string, reason: string) => {
      setCommunityPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, reported: true, reportReason: reason } : p))
      );
      pushToast('Content reported', 'Moderators have been notified for review.', 'info');
    },
    [pushToast]
  );

  const deleteCommunityPost = useCallback(
    (postId: string) => {
      setCommunityPosts((prev) => prev.filter((p) => p.id !== postId));
      addAuditLog('Removed community post', postId, 'warning');
      pushToast('Post removed', 'Moderation action recorded.', 'info');
    },
    [addAuditLog, pushToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const bookmarkedProjectIds = bookmarksMap[currentUser?.id ?? 'guest'] ?? [];

  const toggleProjectBookmark = useCallback(
    (projectId: string) => {
      const uid = currentUser?.id ?? 'guest';
      const currentlySaved = (bookmarksMap[uid] ?? []).includes(projectId);
      setBookmarksMap((prev) => {
        const existing = prev[uid] ?? [];
        const next = existing.includes(projectId)
          ? existing.filter((id) => id !== projectId)
          : [...existing, projectId];
        return { ...prev, [uid]: next };
      });
      pushToast(
        currentlySaved ? 'Removed from Vault' : 'Saved to Project Vault',
        currentlySaved
          ? 'Project removed from your saved bookmarks.'
          : 'Access bookmarked projects anytime in Student Dashboard.',
        currentlySaved ? 'info' : 'success'
      );
    },
    [bookmarksMap, currentUser, pushToast]
  );

  const effectiveAnimationsEnabled =
    websiteConfig.animations.enabled &&
    visitorPrefs.animationsEnabled &&
    !visitorPrefs.reducedMotion;

  const effectiveParticlesEnabled =
    effectiveAnimationsEnabled &&
    websiteConfig.animations.particlesEnabled &&
    visitorPrefs.particlesEnabled;

  // Ensure existing admins keep sensible permissions if hydrated from older storage
  useEffect(() => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.role === 'superadmin' && !u.permissions) {
          return { ...u, permissions: ALL_ADMIN_PERMISSIONS };
        }
        if (u.role === 'admin' && !u.permissions) {
          return { ...u, permissions: STANDARD_ADMIN_PERMISSIONS };
        }
        return u;
      })
    );
  }, []);

  return (
    <EcosystemContext.Provider
      value={{
        websiteConfig,
        updateWebsiteConfig,
        resetWebsiteConfig,
        visitorPrefs,
        updateVisitorPrefs,
        effectiveAnimationsEnabled,
        effectiveParticlesEnabled,
        currentUser,
        loginDemoAccount,
        loginWithCredentials,
        registerStudentAccount,
        logout,
        updateCurrentUserProfile,
        users,
        setUsers,
        domains,
        setDomains,
        events,
        setEvents,
        eventRegistrations,
        registerForEvent,
        cancelEventRegistration,
        projects,
        setProjects,
        bookmarkedProjectIds,
        toggleProjectBookmark,
        submitProject,
        updateProjectStatus,
        teamMembers,
        setTeamMembers,
        resources,
        setResources,
        roadmapProgress,
        toggleRoadmapStep,
        recruitmentOpenings,
        recruitmentApplications,
        submitRecruitmentApplication,
        updateRecruitmentApplication,
        certificates,
        issueCertificate,
        gallery,
        setGallery,
        announcements,
        addAnnouncement,
        communityPosts,
        addCommunityPost,
        toggleLikePost,
        addCommentToPost,
        reportCommunityPost,
        deleteCommunityPost,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        achievements,
        leaderboard,
        testimonials,
        auditLogs,
        addAuditLog,
        toasts,
        pushToast,
        dismissToast,
      }}
    >
      {children}
    </EcosystemContext.Provider>
  );
};

export function useEcosystem(): EcosystemContextValue {
  const ctx = useContext(EcosystemContext);
  if (!ctx) {
    throw new Error('useEcosystem must be used inside EcosystemProvider');
  }
  return ctx;
}
