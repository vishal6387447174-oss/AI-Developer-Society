export type UserRole = 'student' | 'admin' | 'superadmin';

export type AccentPreset =
  | 'electric'
  | 'nordic'
  | 'zinc'
  | 'sapphire'
  | 'indigo'
  | 'emerald'
  | 'gold'
  | 'cyan'
  | 'violet';

export type ThemeMode = 'dark' | 'light';

export type LayoutDensity = 'comfortable' | 'compact';

export interface User {
  id: string;
  fullName: string;
  email: string;
  studentId: string;
  department: string;
  academicYear: string;
  role: UserRole;
  avatar: string;
  membershipId: string;
  membershipStatus: 'Active' | 'Pending' | 'Alumni' | 'Inactive';
  primaryDomain: string;
  domains: string[];
  designation: string;
  bio: string;
  skills: string[];
  interests: string[];
  points: number;
  joinedAt: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    portfolio?: string;
  };
  permissions?: AdminPermission[];
}

export type AdminPermission =
  | 'manage_members'
  | 'manage_events'
  | 'manage_projects'
  | 'manage_recruitment'
  | 'manage_content'
  | 'manage_certificates'
  | 'moderate_community'
  | 'customize_appearance'
  | 'view_analytics'
  | 'manage_admins'
  | 'view_audit_logs'
  | 'system_settings';

export interface DomainRoadmapLevel {
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  focus: string;
  topics: string[];
  milestoneProject: string;
}

export interface TechnicalDomain {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  overview: string;
  iconName: string;
  accentColor: string;
  image: string;
  technologies: string[];
  whatYouLearn: string[];
  roadmap: DomainRoadmapLevel[];
  recommendedResources: {
    title: string;
    type: 'Course' | 'Documentation' | 'Video' | 'Guide';
    url: string;
  }[];
  projectIdeas: {
    title: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    description: string;
  }[];
  coordinatorName: string;
  coordinatorRole: string;
  coordinatorAvatar: string;
  memberCount: number;
  activeProjectsCount: number;
}

export type EventCategory =
  | 'Hackathon'
  | 'Workshop'
  | 'Seminar'
  | 'Competition'
  | 'Technical Session';

export type EventStatus = 'Upcoming' | 'Ongoing' | 'Past' | 'Archived';

export interface SocietyEvent {
  id: string;
  slug: string;
  title: string;
  category: EventCategory;
  status: EventStatus;
  date: string; // ISO YYYY-MM-DD
  time: string;
  venue: string;
  mode: 'In-Person' | 'Hybrid' | 'Online';
  banner: string;
  shortDescription: string;
  description: string;
  domainId: string;
  registrationDeadline: string;
  registrationOpen: boolean;
  capacity: number;
  registeredCount: number;
  schedule: { time: string; activity: string }[];
  speakers: { name: string; role: string; org: string; avatar: string }[];
  organizers: string[];
  requirements: string[];
  faqs: { q: string; a: string }[];
  featured?: boolean;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  userName: string;
  userEmail: string;
  department: string;
  registeredAt: string;
  status: 'Confirmed' | 'Attended' | 'Cancelled';
}

export type ProjectCategory =
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Web Development'
  | 'App Development'
  | 'Robotics'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Open Source';

export type ProjectReviewStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'Rejected'
  | 'Published';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  architecture: string;
  features: string[];
  techStack: string[];
  thumbnail: string;
  screenshots: string[];
  developers: { name: string; role: string; avatar: string }[];
  githubUrl: string;
  liveDemoUrl?: string;
  documentationSummary?: string;
  status: ProjectReviewStatus;
  featured: boolean;
  submittedByUserId: string;
  submittedAt: string;
  stars: number;
}

export type TeamCategory =
  | 'Faculty Coordinator'
  | 'Executive Leadership'
  | 'Technical Heads'
  | 'AI/ML Team'
  | 'Web Development Team'
  | 'App Development Team'
  | 'Graphics & UI/UX Team'
  | 'Event Management Team'
  | 'Community Management Team';

export interface TeamMember {
  id: string;
  fullName: string;
  designation: string;
  category: TeamCategory;
  department: string;
  year?: string;
  bio: string;
  avatar: string;
  interests: string[];
  skills: string[];
  linkedin?: string;
  github?: string;
  portfolio?: string;
  featuredOnHome?: boolean;
}

export type ResourceCategory =
  | 'AI & Machine Learning'
  | 'Python'
  | 'C & C++'
  | 'Java'
  | 'Web Development'
  | 'Data Science'
  | 'Cloud Computing'
  | 'Git & GitHub'
  | 'UI/UX'
  | 'Cybersecurity';

export interface LearningResource {
  id: string;
  title: string;
  category: ResourceCategory;
  type: 'Roadmap' | 'Tutorial' | 'Documentation' | 'Video' | 'Notes' | 'Project Idea' | 'Course';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  author: string;
  authorized: boolean;
  externalUrl: string;
  tags: string[];
}

export interface CareerRoadmap {
  id: string;
  roleTitle: string;
  summary: string;
  estimatedTime: string;
  steps: {
    id: string;
    title: string;
    description: string;
    skills: string[];
  }[];
}

export type RecruitmentStatus =
  | 'Submitted'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview Scheduled'
  | 'Selected'
  | 'Rejected';

export interface RecruitmentOpening {
  id: string;
  title: string;
  domain: string;
  openSpots: number;
  eligibility: string[];
  responsibilities: string[];
  deadline: string;
  isOpen: boolean;
}

export interface RecruitmentApplication {
  id: string;
  userId?: string;
  fullName: string;
  collegeEmail: string;
  studentId: string;
  department: string;
  year: string;
  preferredDomain: string;
  skills: string;
  experience: string;
  portfolioUrl?: string;
  githubUrl: string;
  linkedinUrl?: string;
  motivation: string;
  workSamples?: string;
  status: RecruitmentStatus;
  internalNotes?: string;
  interviewDate?: string;
  submittedAt: string;
}

export interface CommunityComment {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
}

export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  category:
    | 'Discussion'
    | 'Technical Question'
    | 'Project Collaboration'
    | 'Team Formation'
    | 'Announcement'
    | 'Resource Share';
  domainGroup: string;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  likedByMe?: boolean;
  reported?: boolean;
  reportReason?: string;
  pinned?: boolean;
  createdAt: string;
  comments: CommunityComment[];
}

export interface CertificateRecord {
  id: string;
  certificateId: string;
  recipientUserId: string;
  recipientName: string;
  title: string;
  eventOrProgram: string;
  issuingOrganization: string;
  issueDate: string;
  domain: string;
  status: 'Valid' | 'Revoked';
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Workshops'
    | 'Hackathons'
    | 'Seminars'
    | 'Project Exhibitions'
    | 'Competitions'
    | 'Team Activities'
    | 'Celebrations';
  imageUrl: string;
  caption: string;
  date: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  category: 'General' | 'Event' | 'Recruitment' | 'Achievement';
  publishedAt: string;
  publishedBy: string;
  pinned?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category:
    | 'Event'
    | 'Recruitment'
    | 'Project'
    | 'Announcement'
    | 'Certificate'
    | 'Community';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  earnedAt?: string;
  unlocked: boolean;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar: string;
  domain: string;
  department: string;
  points: number;
  projectsCount: number;
  eventsAttended: number;
  badgesCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
  quote: string;
  achievement: string;
  isDemo: boolean;
}

export interface AuditLogEntry {
  id: string;
  actorName: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
}

export type HomeSectionId =
  | 'stats'
  | 'about'
  | 'domains'
  | 'events'
  | 'projects'
  | 'team'
  | 'gallery'
  | 'testimonials'
  | 'cta';

export interface WebsiteConfig {
  societyName: string;
  shortName: string;
  tagline: string;
  secondaryTagline: string;
  collegeName: string;
  collegeAddress: string;
  contactEmail: string;
  facultyAdvisorName: string;
  facultyAdvisorEmail: string;
  socialLinks: {
    github: string;
    linkedin: string;
    instagram: string;
    discord: string;
    youtube: string;
  };
  theme: {
    defaultMode: ThemeMode;
    accentColor: AccentPreset;
    cardStyle: 'glass' | 'solid' | 'bordered';
    buttonStyle: 'gradient' | 'solid' | 'pill';
    fontPreset: 'space-inter' | 'modern-clean';
  };
  hero: {
    statusBadge: string;
    heading: string;
    description: string;
    primaryCtaText: string;
    secondaryCtaText: string;
    tertiaryCtaText: string;
    backgroundImageUrl: string;
    show3DVisual: boolean;
  };
  animations: {
    enabled: boolean;
    particlesEnabled: boolean;
    threeDEnabled: boolean;
    scrollEffectsEnabled: boolean;
    intensity: 'subtle' | 'balanced' | 'high';
    speed: 'slow' | 'normal' | 'fast';
  };
  homepageSections: {
    id: HomeSectionId;
    label: string;
    visible: boolean;
    title: string;
    subtitle: string;
  }[];
  stats: {
    activeMembers: number;
    projectsBuilt: number;
    eventsOrganized: number;
    technicalDomains: number;
    hackathonParticipation: number;
  };
  aboutContent: {
    story: string;
    vision: string;
    mission: string;
    philosophy: string;
    objectives: string[];
  };
}

export interface VisitorPreferences {
  themeMode: ThemeMode;
  accentColor: AccentPreset;
  animationsEnabled: boolean;
  reducedMotion: boolean;
  particlesEnabled: boolean;
  soundEffectsEnabled: boolean;
  layoutDensity: LayoutDensity;
}
