import type { WebsiteConfig, VisitorPreferences } from '@/types';

export const DEFAULT_WEBSITE_CONFIG: WebsiteConfig = {
  societyName: 'AI Developer Society',
  shortName: 'ADS',
  tagline: 'Imagine. Innovate. Build the Future.',
  secondaryTagline: 'Where Curiosity Meets Innovation.',
  collegeName: 'School of Engineering & Technology (Demo Campus)',
  collegeAddress: 'Innovation Block, Level 3, Tech Campus, New Delhi — 110001 (Placeholder)',
  contactEmail: 'hello@aidevelopersociety.edu.example',
  facultyAdvisorName: 'Dr. Arvind Mehta (Demo Profile)',
  facultyAdvisorEmail: 'faculty.advisor@aidevelopersociety.edu.example',
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    discord: 'https://discord.com',
    youtube: 'https://youtube.com',
  },
  theme: {
    defaultMode: 'dark',
    accentColor: 'nordic',
    cardStyle: 'glass',
    buttonStyle: 'gradient',
    fontPreset: 'space-inter',
  },
  hero: {
    statusBadge: 'INNOVATION STARTS HERE.',
    heading: 'BUILD BEYOND LIMITS.',
    description:
      'Where curiosity meets innovation. Explore Artificial Intelligence, Machine Learning, Robotics, Web Development, and emerging technologies with a community of creators and innovators.',
    primaryCtaText: 'Explore Society',
    secondaryCtaText: 'Join Our Community',
    tertiaryCtaText: 'Discover Projects',
    backgroundImageUrl:
      'https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=1600&q=80',
    show3DVisual: true,
  },
  animations: {
    enabled: true,
    particlesEnabled: true,
    threeDEnabled: true,
    scrollEffectsEnabled: true,
    intensity: 'balanced',
    speed: 'normal',
  },
  homepageSections: [
    {
      id: 'stats',
      label: 'Ecosystem Impact Metrics',
      visible: true,
      title: 'Measurable Momentum',
      subtitle: 'Demonstration metrics showcasing our multi-domain student builder community.',
    },
    {
      id: 'about',
      label: 'About Society Preview',
      visible: true,
      title: 'Engineering Tomorrow, Today',
      subtitle: 'A multidisciplinary student innovation lab bridging academic theory and production AI.',
    },
    {
      id: 'domains',
      label: 'Technical Domains',
      visible: true,
      title: 'Nine Specialized Engineering Guilds',
      subtitle: 'Structured pathways from foundational syntax to deployed systems and research.',
    },
    {
      id: 'events',
      label: 'Upcoming Events',
      visible: true,
      title: 'Hackathons, Labs & Summits',
      subtitle: 'Hands-on technical gatherings built to ship real prototypes under mentorship.',
    },
    {
      id: 'projects',
      label: 'Featured Projects',
      visible: true,
      title: 'Built Inside ADS Labs',
      subtitle: 'Peer-reviewed student software, ML models, and hardware prototypes.',
    },
    {
      id: 'team',
      label: 'Leadership & Core Team',
      visible: true,
      title: 'The Builders Behind ADS',
      subtitle: 'Faculty mentors and student leads orchestrating research and engineering.',
    },
    {
      id: 'gallery',
      label: 'Innovation Gallery',
      visible: true,
      title: 'Inside Our Campus Labs',
      subtitle: 'Highlights from demo days, 36-hour hackathons, and deep-dive workshops.',
    },
    {
      id: 'testimonials',
      label: 'Member Stories',
      visible: true,
      title: 'Voices From the Community',
      subtitle: 'Demonstration testimonials illustrating student growth across domains.',
    },
    {
      id: 'cta',
      label: 'Join Society CTA',
      visible: true,
      title: "YOUR IDEAS CAN SHAPE TOMORROW'S TECHNOLOGY.",
      subtitle: 'Collaborate with researchers, engineers, and designers building real-world systems.',
    },
  ],
  stats: {
    activeMembers: 420,
    projectsBuilt: 68,
    eventsOrganized: 34,
    technicalDomains: 9,
    hackathonParticipation: 1250,
  },
  aboutContent: {
    story:
      'Founded by student engineers and faculty researchers who believed campus learning should go far beyond lecture slides, AI Developer Society (ADS) brings together builders across AI, systems engineering, robotics, and design to ship open-source software and applied research.',
    vision:
      'To cultivate a self-sustaining campus innovation ecosystem where every curious student can transition from learner to builder, researcher, and ethical technology leader.',
    mission:
      'We empower students through structured domain roadmaps, peer mentorship, open-source project incubators, industry-grade hackathons, and collaborative research groups.',
    philosophy:
      'Learn in public. Build with rigor. Share open knowledge. Every line of code and model weight should solve a meaningful real-world problem responsibly.',
    objectives: [
      'Bridge the gap between classroom computer science and production AI engineering.',
      'Foster cross-disciplinary collaboration across AI/ML, Web, Mobile, Cloud, Security, and Design.',
      'Mentor students to publish open-source tools, research papers, and hackathon-winning products.',
      'Promote ethical, interpretable, and accessible technology across campus and beyond.',
    ],
  },
};

export const DEFAULT_VISITOR_PREFERENCES: VisitorPreferences = {
  themeMode: 'dark',
  accentColor: 'nordic',
  animationsEnabled: true,
  reducedMotion: false,
  particlesEnabled: true,
  soundEffectsEnabled: false,
  layoutDensity: 'comfortable',
};
