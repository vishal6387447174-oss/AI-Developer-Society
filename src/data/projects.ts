import type { ProjectItem } from '@/types';

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'prj-1',
    slug: 'campus-copilot-rag',
    title: 'ScholarMind — Research & Syllabus Copilot',
    category: 'Artificial Intelligence',
    shortDescription:
      'Hybrid retrieval assistant indexing academic PDFs, lecture notes, and citation graphs with inline source verification.',
    overview:
      'ScholarMind helps students navigate dense research papers and university syllabi by pairing hybrid semantic+keyword search with strict page-level citation grounding.',
    problemStatement:
      'Students spend hours hunting across scattered lecture slides and dense PDFs without knowing which answer claims are actually backed by course material.',
    proposedSolution:
      'A multi-stage RAG pipeline with layout-aware chunking, cross-encoder reranking, and mandatory bounding-box citation badges.',
    architecture:
      'React + TypeScript frontend streaming responses from a FastAPI orchestrator, backed by Qdrant vector search and PostgreSQL metadata.',
    features: [
      'Page-level citation highlighting inside PDF previews',
      'Automated concept flashcard & quiz synthesis',
      'Zero-hallucination abstention mode when sources are missing',
    ],
    techStack: ['React', 'TypeScript', 'Python', 'FastAPI', 'Qdrant', 'PyTorch'],
    thumbnail:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    ],
    developers: [
      {
        name: 'Aarav Sharma (Demo)',
        role: 'AI Systems Lead',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Ananya Verma (Demo)',
        role: 'ML Evaluation',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      },
    ],
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
    documentationSummary: 'Includes evaluation benchmark scripts and docker-compose setup.',
    status: 'Published',
    featured: true,
    submittedByUserId: 'usr-student-1',
    submittedAt: '2026-11-15',
    stars: 148,
  },
  {
    id: 'prj-2',
    slug: 'visionguard-edge-safety',
    title: 'VisionGuard — Edge Lab Safety Sentinel',
    category: 'Robotics',
    shortDescription:
      'Quantized YOLOv8 + ESP32-CAM perimeter monitor detecting lab PPE compliance and thermal anomalies offline.',
    overview:
      'VisionGuard runs privacy-preserving on-device computer vision inside campus hardware and chemistry labs to alert operators of missing safety gear or overheating equipment.',
    problemStatement:
      'Cloud-streamed CCTV raises privacy concerns and high bandwidth latency in workshop environments.',
    proposedSolution:
      'Edge-quantized ONNX/TFLite inference running locally with anonymized event telemetry sent over MQTT.',
    architecture:
      'Jetson Nano + ESP32 sensor nodes publishing alerts to a React live telemetry console via WebSockets.',
    features: [
      '100% local video processing with zero raw footage stored',
      'Sub-80ms helmet, goggle, and lab-coat detection',
      'Real-time MQTT alert integration',
    ],
    techStack: ['PyTorch', 'ONNX', 'ROS 2', 'ESP32', 'MQTT', 'React'],
    thumbnail:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    ],
    developers: [
      {
        name: 'Vikramaditya Rao (Demo)',
        role: 'Hardware & Edge AI',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
      },
    ],
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
    status: 'Published',
    featured: true,
    submittedByUserId: 'usr-student-1',
    submittedAt: '2026-10-28',
    stars: 112,
  },
  {
    id: 'prj-3',
    slug: 'pulsegrid-energy-twin',
    title: 'PulseGrid — Campus Energy Digital Twin',
    category: 'Data Science',
    shortDescription:
      'Time-series forecasting and interactive spatial dashboard optimizing HVAC and solar microgrid loads.',
    overview:
      'PulseGrid ingests simulated smart-meter telemetry across academic blocks to forecast peak demand and recommend load-shifting schedules.',
    problemStatement:
      'Campus buildings experience avoidable peak electricity surcharges due to uncoordinated lab and HVAC schedules.',
    proposedSolution:
      'Temporal Fusion Transformer forecasting paired with a DuckDB analytical backend and Recharts visual simulator.',
    architecture:
      'Python forecasting worker + DuckDB analytical layer + Vite/React interactive visualization suite.',
    features: [
      '48-hour block-level energy demand prediction',
      'What-if solar storage dispatch simulator',
      'CSV / Parquet report exports for sustainability audits',
    ],
    techStack: ['Python', 'DuckDB', 'XGBoost', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    thumbnail:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    ],
    developers: [
      {
        name: 'Kabir Joshi (Demo)',
        role: 'Data Science Lead',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      },
    ],
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
    status: 'Published',
    featured: true,
    submittedByUserId: 'usr-student-3',
    submittedAt: '2026-11-04',
    stars: 96,
  },
  {
    id: 'prj-4',
    slug: 'aegis-prompt-firewall',
    title: 'AegisLLM — Prompt Injection & PII Firewall',
    category: 'Cybersecurity',
    shortDescription:
      'Lightweight reverse-proxy middleware redacting sensitive student PII and blocking adversarial jailbreaks.',
    overview:
      'Designed by the ADS Cybersecurity Guild, AegisLLM inspects outbound prompts and inbound completions against OWASP LLM Top 10 risk patterns.',
    problemStatement:
      'Student apps integrating LLM APIs often leak API keys, student IDs, or fall victim to indirect prompt injections.',
    proposedSolution:
      'Deterministic regex + NER PII scrubber combined with a fast DistilBERT adversarial intent classifier.',
    architecture: 'Node.js gateway + ONNX classification microservice + audit log dashboard.',
    features: [
      'Sub-15ms PII masking (emails, IDs, tokens)',
      'Configurable policy rules & audit trail',
      'Drop-in OpenAI-compatible proxy endpoint',
    ],
    techStack: ['TypeScript', 'Node.js', 'Docker', 'ONNX', 'OWASP', 'PostgreSQL'],
    thumbnail:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80',
    ],
    developers: [
      {
        name: 'Zoya Khan (Demo)',
        role: 'Security Engineer',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      },
      {
        name: 'Rohan Kulkarni (Demo)',
        role: 'Platform Architect',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      },
    ],
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
    status: 'Published',
    featured: true,
    submittedByUserId: 'usr-student-4',
    submittedAt: '2026-11-22',
    stars: 134,
  },
  {
    id: 'prj-5',
    slug: 'signbridge-mobile-translator',
    title: 'SignBridge — Offline Sign Language Companion',
    category: 'App Development',
    shortDescription:
      'On-device MediaPipe hand-landmark translator converting sign gestures into live captions and speech.',
    overview:
      'SignBridge empowers inclusive campus conversations using mobile camera landmark extraction and a compact temporal sequence model running completely offline.',
    problemStatement:
      'Real-time sign interpretation tools often require cloud connectivity and fail inside lecture halls with poor reception.',
    proposedSolution:
      'MediaPipe hand pose estimation paired with a quantized GRU classifier inside a React Native application.',
    architecture: 'React Native + TensorFlow Lite + local text-to-speech engine.',
    features: [
      '30 FPS real-time hand landmark overlay',
      'Works 100% offline with zero data upload',
      'High-contrast accessible caption UI',
    ],
    techStack: ['React Native', 'TensorFlow Lite', 'TypeScript', 'MediaPipe'],
    thumbnail:
      'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1000&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1000&q=80',
    ],
    developers: [
      {
        name: 'Meera Nair (Demo)',
        role: 'Mobile Lead',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      },
    ],
    githubUrl: 'https://github.com',
    liveDemoUrl: 'https://example.com',
    status: 'Published',
    featured: false,
    submittedByUserId: 'usr-student-2',
    submittedAt: '2026-10-12',
    stars: 89,
  },
  {
    id: 'prj-6',
    slug: 'devmesh-team-matcher',
    title: 'DevMesh — Semantic Hackathon Squad Matcher',
    category: 'Web Development',
    shortDescription:
      'Open-source web platform matching hackathon participants by complementary tech stacks and project interests.',
    overview:
      'Pending admin review demo submission illustrating the Project Submission -> Under Review -> Approved/Published workflow.',
    problemStatement:
      'First-year students struggle to find balanced teams with frontend, ML, and design skills before hackathons.',
    proposedSolution:
      'Skill-complementarity scoring engine with GitHub profile previews and instant squad invites.',
    architecture: 'React + Tailwind + Express + PostgreSQL.',
    features: [
      'Complementary skill gap matching',
      'Role-based squad invitations',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    thumbnail:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
    screenshots: [],
    developers: [
      {
        name: 'Aarav Sharma (Demo)',
        role: 'Full-Stack Builder',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      },
    ],
    githubUrl: 'https://github.com',
    status: 'Under Review',
    featured: false,
    submittedByUserId: 'usr-student-1',
    submittedAt: '2026-12-03',
    stars: 0,
  },
];
