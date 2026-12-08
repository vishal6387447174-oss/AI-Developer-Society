import { readStorage, writeStorage } from './storage';
import { DEFAULT_WEBSITE_CONFIG, DEFAULT_VISITOR_PREFERENCES } from '@/data/websiteConfig';
import { INITIAL_DOMAINS } from '@/data/domains';
import { INITIAL_EVENTS, INITIAL_EVENT_REGISTRATIONS } from '@/data/events';
import { INITIAL_PROJECTS } from '@/data/projects';
import { INITIAL_TEAM } from '@/data/team';
import { INITIAL_RESOURCES } from '@/data/resources';
import { INITIAL_COMMUNITY_POSTS } from '@/data/community';
import { INITIAL_USERS } from '@/data/users';
import {
  INITIAL_CERTIFICATES,
  INITIAL_GALLERY,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ACHIEVEMENTS,
  INITIAL_LEADERBOARD,
  INITIAL_TESTIMONIALS,
  INITIAL_RECRUITMENT_OPENINGS,
  INITIAL_RECRUITMENT_APPLICATIONS,
  INITIAL_AUDIT_LOGS,
} from '@/data/extras';
import type {
  WebsiteConfig,
  VisitorPreferences,
  User,
  TechnicalDomain,
  SocietyEvent,
  EventRegistration,
  ProjectItem,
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
  AuditLogEntry,
} from '@/types';

const STORAGE_KEYS = {
  websiteConfig: 'ads_website_config_v1',
  visitorPrefs: 'ads_visitor_prefs_v1',
  users: 'ads_users_v1',
  domains: 'ads_domains_v1',
  events: 'ads_events_v1',
  eventRegs: 'ads_event_regs_v1',
  projects: 'ads_projects_v1',
  team: 'ads_team_v1',
  resources: 'ads_resources_v1',
  community: 'ads_community_v1',
  certificates: 'ads_certificates_v1',
  gallery: 'ads_gallery_v1',
  announcements: 'ads_announcements_v1',
  notifications: 'ads_notifications_v1',
  achievements: 'ads_achievements_v1',
  leaderboard: 'ads_leaderboard_v1',
  testimonials: 'ads_testimonials_v1',
  recruitmentOpenings: 'ads_rec_openings_v1',
  recruitmentApps: 'ads_rec_apps_v1',
  auditLogs: 'ads_audit_logs_v1',
  roadmapProgress: 'ads_roadmap_progress_v1',
  projectBookmarks: 'ads_project_bookmarks_v1',
  sessionUser: 'ads_demo_session_v1',
};

export const configService = {
  getWebsiteConfig: (): WebsiteConfig => readStorage(STORAGE_KEYS.websiteConfig, DEFAULT_WEBSITE_CONFIG),
  saveWebsiteConfig: (config: WebsiteConfig): void => writeStorage(STORAGE_KEYS.websiteConfig, config),
  resetWebsiteConfig: (): WebsiteConfig => {
    writeStorage(STORAGE_KEYS.websiteConfig, DEFAULT_WEBSITE_CONFIG);
    return DEFAULT_WEBSITE_CONFIG;
  },
  getVisitorPreferences: (): VisitorPreferences => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const saved = readStorage<VisitorPreferences | null>(STORAGE_KEYS.visitorPrefs, null);
    if (saved) return saved;
    return {
      ...DEFAULT_VISITOR_PREFERENCES,
      reducedMotion: Boolean(prefersReduced),
    };
  },
  saveVisitorPreferences: (prefs: VisitorPreferences): void =>
    writeStorage(STORAGE_KEYS.visitorPrefs, prefs),
};

export const memberService = {
  getAll: (): User[] => readStorage(STORAGE_KEYS.users, INITIAL_USERS),
  saveAll: (items: User[]): void => writeStorage(STORAGE_KEYS.users, items),
};

export const domainService = {
  getAll: (): TechnicalDomain[] => readStorage(STORAGE_KEYS.domains, INITIAL_DOMAINS),
  saveAll: (items: TechnicalDomain[]): void => writeStorage(STORAGE_KEYS.domains, items),
};

export const eventService = {
  getAll: (): SocietyEvent[] => readStorage(STORAGE_KEYS.events, INITIAL_EVENTS),
  saveAll: (items: SocietyEvent[]): void => writeStorage(STORAGE_KEYS.events, items),
  getRegistrations: (): EventRegistration[] =>
    readStorage(STORAGE_KEYS.eventRegs, INITIAL_EVENT_REGISTRATIONS),
  saveRegistrations: (items: EventRegistration[]): void =>
    writeStorage(STORAGE_KEYS.eventRegs, items),
};

export const projectService = {
  getAll: (): ProjectItem[] => readStorage(STORAGE_KEYS.projects, INITIAL_PROJECTS),
  saveAll: (items: ProjectItem[]): void => writeStorage(STORAGE_KEYS.projects, items),
  getBookmarks: (): Record<string, string[]> =>
    readStorage(STORAGE_KEYS.projectBookmarks, { 'usr-student-1': ['prj-1', 'prj-4'] }),
  saveBookmarks: (bookmarks: Record<string, string[]>): void =>
    writeStorage(STORAGE_KEYS.projectBookmarks, bookmarks),
};

export const teamService = {
  getAll: (): TeamMember[] => readStorage(STORAGE_KEYS.team, INITIAL_TEAM),
  saveAll: (items: TeamMember[]): void => writeStorage(STORAGE_KEYS.team, items),
};

export const resourceService = {
  getAll: (): LearningResource[] => readStorage(STORAGE_KEYS.resources, INITIAL_RESOURCES),
  saveAll: (items: LearningResource[]): void => writeStorage(STORAGE_KEYS.resources, items),
  getRoadmapProgress: (): Record<string, string[]> =>
    readStorage(STORAGE_KEYS.roadmapProgress, { 'usr-student-1': ['aiml-1', 'aiml-2', 'fe-1'] }),
  saveRoadmapProgress: (progress: Record<string, string[]>): void =>
    writeStorage(STORAGE_KEYS.roadmapProgress, progress),
};

export const recruitmentService = {
  getOpenings: (): RecruitmentOpening[] =>
    readStorage(STORAGE_KEYS.recruitmentOpenings, INITIAL_RECRUITMENT_OPENINGS),
  saveOpenings: (items: RecruitmentOpening[]): void =>
    writeStorage(STORAGE_KEYS.recruitmentOpenings, items),
  getApplications: (): RecruitmentApplication[] =>
    readStorage(STORAGE_KEYS.recruitmentApps, INITIAL_RECRUITMENT_APPLICATIONS),
  saveApplications: (items: RecruitmentApplication[]): void =>
    writeStorage(STORAGE_KEYS.recruitmentApps, items),
};

export const certificateService = {
  getAll: (): CertificateRecord[] => readStorage(STORAGE_KEYS.certificates, INITIAL_CERTIFICATES),
  saveAll: (items: CertificateRecord[]): void => writeStorage(STORAGE_KEYS.certificates, items),
  verifyByCode: (code: string): CertificateRecord | undefined => {
    const normalized = code.trim().toUpperCase();
    return certificateService
      .getAll()
      .find((c) => c.certificateId.toUpperCase() === normalized);
  },
};

export const announcementService = {
  getAll: (): Announcement[] => readStorage(STORAGE_KEYS.announcements, INITIAL_ANNOUNCEMENTS),
  saveAll: (items: Announcement[]): void => writeStorage(STORAGE_KEYS.announcements, items),
};

export const communityService = {
  getPosts: (): CommunityPost[] => readStorage(STORAGE_KEYS.community, INITIAL_COMMUNITY_POSTS),
  savePosts: (items: CommunityPost[]): void => writeStorage(STORAGE_KEYS.community, items),
};

export const mediaAndExtrasService = {
  getGallery: (): GalleryItem[] => readStorage(STORAGE_KEYS.gallery, INITIAL_GALLERY),
  saveGallery: (items: GalleryItem[]): void => writeStorage(STORAGE_KEYS.gallery, items),
  getNotifications: (): NotificationItem[] =>
    readStorage(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS),
  saveNotifications: (items: NotificationItem[]): void =>
    writeStorage(STORAGE_KEYS.notifications, items),
  getAchievements: (): AchievementBadge[] =>
    readStorage(STORAGE_KEYS.achievements, INITIAL_ACHIEVEMENTS),
  getLeaderboard: (): LeaderboardEntry[] =>
    readStorage(STORAGE_KEYS.leaderboard, INITIAL_LEADERBOARD),
  getTestimonials: (): Testimonial[] =>
    readStorage(STORAGE_KEYS.testimonials, INITIAL_TESTIMONIALS),
  getAuditLogs: (): AuditLogEntry[] => readStorage(STORAGE_KEYS.auditLogs, INITIAL_AUDIT_LOGS),
  saveAuditLogs: (items: AuditLogEntry[]): void => writeStorage(STORAGE_KEYS.auditLogs, items),
};

export const sessionService = {
  getCurrentUserId: (): string | null => readStorage<string | null>(STORAGE_KEYS.sessionUser, null),
  setCurrentUserId: (userId: string | null): void => writeStorage(STORAGE_KEYS.sessionUser, userId),
};
