import type { SocietyEvent, EventRegistration } from '@/types';

export const INITIAL_EVENTS: SocietyEvent[] = [
  {
    id: 'evt-1',
    slug: 'neuralhack-2026',
    title: 'NeuralHack 2026: 36-Hour Agentic AI Hackathon',
    category: 'Hackathon',
    status: 'Upcoming',
    date: '2026-12-19',
    time: '09:00 AM – 09:00 PM (+1 Day)',
    venue: 'Main Innovation Auditorium & ADS Labs',
    mode: 'In-Person',
    banner:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Flagship campus AI hackathon focused on autonomous workflows, multimodal accessibility, and civic tooling.',
    description:
      'NeuralHack 2026 brings together 300+ student builders across tracks in Agentic AI, Applied Vision, Edge Robotics, and Developer Tooling. Teams work closely with faculty and industry mentors over 36 hours to ship live demos.',
    domainId: 'dom-ai',
    registrationDeadline: '2026-12-16',
    registrationOpen: true,
    capacity: 320,
    registeredCount: 248,
    featured: true,
    schedule: [
      { time: 'Day 1 · 09:00 AM', activity: 'Check-in, Opening Keynote & Problem Track Reveal' },
      { time: 'Day 1 · 11:00 AM', activity: 'Hacking Begins + Mentor Architecture Reviews' },
      { time: 'Day 1 · 08:00 PM', activity: 'Midnight Prototyping Checkpoint & GPU Clinic' },
      { time: 'Day 2 · 04:00 PM', activity: 'Code Freeze & Preliminary Pitching' },
      { time: 'Day 2 · 07:00 PM', activity: 'Live Demo Finals & Awards Ceremony' },
    ],
    speakers: [
      {
        name: 'Dr. Arvind Mehta (Demo)',
        role: 'Faculty Coordinator',
        org: 'School of Engineering & Technology',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Ananya Verma (Demo)',
        role: 'Society President',
        org: 'AI Developer Society',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      },
    ],
    organizers: ['ADS Core Executive Team', 'Event Management Guild'],
    requirements: [
      'Valid student ID (teams of 2–4 members)',
      'Laptop with Python 3.10+ or Node.js 20+ installed',
      'Open-source repository initialized during the hackathon window',
    ],
    faqs: [
      {
        q: 'Can beginners participate?',
        a: 'Yes! Dedicated beginner mentor hours and starter templates are provided for first-time builders.',
      },
      {
        q: 'Are compute credits provided?',
        a: 'Demo track finalists receive sandboxed cloud inference vouchers for evaluation.',
      },
    ],
  },
  {
    id: 'evt-2',
    slug: 'rag-systems-bootcamp',
    title: 'Production RAG & Evaluation Workshop',
    category: 'Workshop',
    status: 'Upcoming',
    date: '2026-12-12',
    time: '02:00 PM – 05:30 PM',
    venue: 'Seminar Hall B2 + Live Stream',
    mode: 'Hybrid',
    banner:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Hands-on engineering lab on hybrid vector search, citation grounding, and automated hallucination evals.',
    description:
      'Move beyond naive chatbot tutorials. In this hands-on studio, you will build a hybrid dense+BM25 retriever, structure citation verification, and benchmark latency and faithfulness.',
    domainId: 'dom-ai',
    registrationDeadline: '2026-12-11',
    registrationOpen: true,
    capacity: 120,
    registeredCount: 94,
    featured: true,
    schedule: [
      { time: '02:00 PM', activity: 'Architecture of Modern Retrieval Systems' },
      { time: '03:00 PM', activity: 'Hands-on Lab: Hybrid Indexing & Reranking' },
      { time: '04:30 PM', activity: 'Building Automated Faithfulness Benchmarks' },
    ],
    speakers: [
      {
        name: 'Aarav Sharma (Demo)',
        role: 'AI Architecture Lead',
        org: 'AI Developer Society',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      },
    ],
    organizers: ['AI & Agents Guild'],
    requirements: ['Basic Python familiarity', 'Laptop recommended'],
    faqs: [
      {
        q: 'Will starter notebooks be shared?',
        a: 'Yes, all attendees receive the GitHub starter repo before the session.',
      },
    ],
  },
  {
    id: 'evt-3',
    slug: 'winter-open-source-sprint',
    title: 'ADS Winter Open-Source & Cloud Sprint',
    category: 'Technical Session',
    status: 'Ongoing',
    date: '2026-12-07',
    time: '04:00 PM – 06:30 PM',
    venue: 'ADS Collaboration Pod & Discord Stage',
    mode: 'Hybrid',
    banner:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Two-week guided sprint shipping PRs to ADS campus tools, React component libraries, and ML benchmarks.',
    description:
      'Collaborate in mentored pods to ship real pull requests, learn Git rebase hygiene, CI/CD checks, and production code review etiquette.',
    domainId: 'dom-web',
    registrationDeadline: '2026-12-14',
    registrationOpen: true,
    capacity: 150,
    registeredCount: 112,
    featured: true,
    schedule: [
      { time: '04:00 PM', activity: 'Issue Triage & Squad Assignments' },
      { time: '05:00 PM', activity: 'Pair Programming & PR Review Clinic' },
    ],
    speakers: [
      {
        name: 'Rohan Kulkarni (Demo)',
        role: 'Technical Head',
        org: 'AI Developer Society',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      },
    ],
    organizers: ['Web Engineering Guild', 'Cloud & DevOps Guild'],
    requirements: ['GitHub account', 'Basic Git CLI knowledge'],
    faqs: [
      { q: 'Do contributors get certificates?', a: 'Verified contributors with 2+ merged PRs earn an Open-Source Contributor certificate.' },
    ],
  },
  {
    id: 'evt-4',
    slug: 'ros2-autonomous-rover-lab',
    title: 'ROS 2 & Edge Vision Robotics Lab',
    category: 'Workshop',
    status: 'Upcoming',
    date: '2026-12-27',
    time: '10:30 AM – 02:30 PM',
    venue: 'Robotics & Embedded Lab 204',
    mode: 'In-Person',
    banner:
      'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Configure ROS 2 sensor pipelines, SLAM mapping, and real-time obstacle avoidance on campus test rovers.',
    description:
      'A practical hardware-software lab covering LiDAR point clouds, ROS 2 topics, and quantized edge vision inference on embedded Linux boards.',
    domainId: 'dom-robotics',
    registrationDeadline: '2026-12-24',
    registrationOpen: true,
    capacity: 45,
    registeredCount: 38,
    featured: false,
    schedule: [
      { time: '10:30 AM', activity: 'ROS 2 Graph & Sensor Calibration' },
      { time: '12:00 PM', activity: 'Live Rover Navigation Arena Trial' },
    ],
    speakers: [
      {
        name: 'Vikramaditya Rao (Demo)',
        role: 'Robotics & Hardware Lead',
        org: 'AI Developer Society',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
      },
    ],
    organizers: ['Robotics & IoT Guild'],
    requirements: ['Ubuntu / WSL2 or Docker installed'],
    faqs: [{ q: 'Are hardware kits provided?', a: 'Yes, shared lab kits are available for all registered participants.' }],
  },
  {
    id: 'evt-5',
    slug: 'cyber-shield-ctf-2026',
    title: 'CyberShield Campus CTF & AppSec Arena',
    category: 'Competition',
    status: 'Upcoming',
    date: '2027-01-10',
    time: '11:00 AM – 06:00 PM',
    venue: 'Systems Lab 1 & Online Judge',
    mode: 'Hybrid',
    banner:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Jeopardy-style Capture The Flag covering Web AppSec, Cryptography, Forensics, and AI Prompt Defense.',
    description:
      'Test your offensive and defensive security reasoning across 24 progressive challenges designed by the ADS Cybersecurity Guild.',
    domainId: 'dom-sec',
    registrationDeadline: '2027-01-08',
    registrationOpen: true,
    capacity: 200,
    registeredCount: 131,
    featured: false,
    schedule: [
      { time: '11:00 AM', activity: 'CTF Rules Briefing & VPN Onboarding' },
      { time: '11:30 AM', activity: '6-Hour Challenge Window' },
      { time: '05:30 PM', activity: 'Writeup Walkthroughs & Winner Announcement' },
    ],
    speakers: [
      {
        name: 'Zoya Khan (Demo)',
        role: 'AppSec & CTF Lead',
        org: 'AI Developer Society',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      },
    ],
    organizers: ['Cybersecurity Guild'],
    requirements: ['Solo or Duo teams', 'Ethical conduct pledge'],
    faqs: [{ q: 'Are there beginner challenges?', a: 'Yes, 8 introductory flags cover Linux, encoding, and basic web inspection.' }],
  },
  {
    id: 'evt-6',
    slug: 'ai-design-systems-seminar',
    title: 'Human-AI Interfaces & Design Systems Seminar',
    category: 'Seminar',
    status: 'Past',
    date: '2026-11-18',
    time: '03:30 PM – 05:00 PM',
    venue: 'Design Studio 102',
    mode: 'In-Person',
    banner:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Exploring streaming UI patterns, explainable confidence indicators, and accessible design tokens.',
    description:
      'Past seminar examining how designers craft trustworthy, transparent interfaces for probabilistic AI tools.',
    domainId: 'dom-uiux',
    registrationDeadline: '2026-11-17',
    registrationOpen: false,
    capacity: 90,
    registeredCount: 90,
    featured: false,
    schedule: [{ time: '03:30 PM', activity: 'Keynote & Figma Token Demo' }],
    speakers: [
      {
        name: 'Ishita Kapoor (Demo)',
        role: 'Product Design Lead',
        org: 'AI Developer Society',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      },
    ],
    organizers: ['UI/UX & Design Guild'],
    requirements: ['Open to all departments'],
    faqs: [],
  },
];

export const INITIAL_EVENT_REGISTRATIONS: EventRegistration[] = [
  {
    id: 'reg-1',
    eventId: 'evt-1',
    userId: 'usr-student-1',
    userName: 'Aarav Sharma',
    userEmail: 'student@ads.demo',
    department: 'Computer Science & AI',
    registeredAt: '2026-12-01T10:20:00Z',
    status: 'Confirmed',
  },
  {
    id: 'reg-2',
    eventId: 'evt-6',
    userId: 'usr-student-1',
    userName: 'Aarav Sharma',
    userEmail: 'student@ads.demo',
    department: 'Computer Science & AI',
    registeredAt: '2026-11-10T09:00:00Z',
    status: 'Attended',
  },
];
