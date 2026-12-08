import type { TechnicalDomain } from '@/types';

export const INITIAL_DOMAINS: TechnicalDomain[] = [
  {
    id: 'dom-ai',
    slug: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    shortName: 'AI & Agents',
    tagline: 'Reasoning systems, LLM orchestration, computer vision, and autonomous agents.',
    description:
      'Explore symbolic & neural AI, large language models, RAG architectures, multimodal reasoning, and ethical agentic workflows.',
    overview:
      'The Artificial Intelligence guild focuses on designing intelligent systems capable of perception, reasoning, planning, and tool use. Members build multi-agent workflows, retrieval-augmented generation pipelines, and multimodal applications evaluated with strict benchmarks.',
    iconName: 'Cpu',
    accentColor: '#3B82F6',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
    technologies: ['Python', 'PyTorch', 'LangGraph', 'OpenAI / Gemini APIs', 'Vector DBs', 'ONNX'],
    whatYouLearn: [
      'Foundations of search, planning, and knowledge representation',
      'Prompt engineering, structured outputs, and tool-calling agents',
      'Retrieval-Augmented Generation (RAG) & semantic indexing',
      'AI safety, hallucination evaluation, and red-teaming',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Python, APIs & Prompt Systems',
        topics: ['Python async essentials', 'LLM inference basics', 'Structured JSON outputs', 'Vector embeddings'],
        milestoneProject: 'Campus FAQ Assistant with semantic search',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'RAG Pipelines & Multimodal AI',
        topics: ['Chunking & hybrid retrieval', 'Vision-Language models', 'Evaluation harnesses', 'Streaming UX'],
        milestoneProject: 'Research Paper Copilot with citation grounding',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Autonomous Agents & Fine-Tuning',
        topics: ['Multi-agent orchestration', 'LoRA / QLoRA fine-tuning', 'Inference optimization', 'Guardrails'],
        milestoneProject: 'Domain-specific Autonomous Code & Lab Assistant',
      },
    ],
    recommendedResources: [
      { title: 'CS50 AI Foundations', type: 'Course', url: 'https://cs50.harvard.edu/ai/' },
      { title: 'Hugging Face LLM Course', type: 'Course', url: 'https://huggingface.co/learn' },
      { title: 'Anthropic & Google Prompting Guides', type: 'Guide', url: 'https://ai.google.dev/docs' },
    ],
    projectIdeas: [
      { title: 'Lab Safety Vision Sentinel', difficulty: 'Intermediate', description: 'Real-time PPE detection using edge vision models.' },
      { title: 'Multi-Agent Hackathon Judge', difficulty: 'Advanced', description: 'Automated rubric scorer for project repositories.' },
    ],
    coordinatorName: 'Aarav Sharma (Demo Lead)',
    coordinatorRole: 'AI Architecture Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    memberCount: 112,
    activeProjectsCount: 14,
  },
  {
    id: 'dom-ml',
    slug: 'machine-learning',
    name: 'Machine Learning',
    shortName: 'Machine Learning',
    tagline: 'Statistical learning, deep neural architectures, and reproducible model training.',
    description:
      'Master supervised/unsupervised modeling, gradient boosting, CNNs, Transformers, and MLOps experiment tracking.',
    overview:
      'Our Machine Learning track takes students from linear algebra intuition to training custom PyTorch architectures, tuning hyperparameters, and deploying low-latency inference endpoints.',
    iconName: 'BrainCircuit',
    accentColor: '#22D3EE',
    image:
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1000&q=80',
    technologies: ['PyTorch', 'Scikit-Learn', 'XGBoost', 'Weights & Biases', 'CUDA', 'FastAPI'],
    whatYouLearn: [
      'Mathematical intuition behind optimization, loss landscapes, and regularization',
      'Feature engineering and tabular modeling with XGBoost & LightGBM',
      'Deep learning with CNNs, RNNs, and attention mechanisms',
      'Experiment tracking, model registries, and drift monitoring',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Classical ML & Math Foundations',
        topics: ['NumPy & linear algebra', 'Regression & classification', 'Cross-validation', 'Decision trees'],
        milestoneProject: 'Student Performance & Attrition Predictor',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'Deep Learning with PyTorch',
        topics: ['Autograd & custom Datasets', 'CNNs & transfer learning', 'Regularization & schedulers', 'W&B logging'],
        milestoneProject: 'Plant Pathology Image Classifier with Grad-CAM',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Transformers & Production MLOps',
        topics: ['Self-attention from scratch', 'Quantization & ONNX', 'Distributed training', 'CI/CD for ML'],
        milestoneProject: 'Custom Transformer for Regional Dialect ASR',
      },
    ],
    recommendedResources: [
      { title: 'fast.ai Practical Deep Learning', type: 'Course', url: 'https://course.fast.ai/' },
      { title: 'PyTorch Official Tutorials', type: 'Documentation', url: 'https://pytorch.org/tutorials/' },
    ],
    projectIdeas: [
      { title: 'Campus Energy Load Forecaster', difficulty: 'Intermediate', description: 'Time-series forecasting for hostel & lab power usage.' },
      { title: 'ECG Anomaly Detector', difficulty: 'Advanced', description: '1D ResNet classifying arrhythmia patterns.' },
    ],
    coordinatorName: 'Ananya Verma (Demo Lead)',
    coordinatorRole: 'ML Research Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    memberCount: 98,
    activeProjectsCount: 12,
  },
  {
    id: 'dom-web',
    slug: 'web-development',
    name: 'Web Development',
    shortName: 'Web Engineering',
    tagline: 'High-performance full-stack applications, edge APIs, and accessible interfaces.',
    description:
      'Build resilient modern web platforms with React, TypeScript, Next.js, Node.js, PostgreSQL, and WebSockets.',
    overview:
      'The Web Development guild trains engineers to architect scalable frontend systems and robust backend APIs with strict type safety, Web Vitals optimization, and WCAG accessibility.',
    iconName: 'Globe',
    accentColor: '#8B5CF6',
    image:
      'https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=1000&q=80',
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    whatYouLearn: [
      'Semantic HTML, CSS layout mastery, and accessible interactive patterns',
      'React state management, rendering performance, and TypeScript architecture',
      'REST/GraphQL APIs, authentication, and relational database modeling',
      'Automated testing, caching, and CI/CD deployment pipelines',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Modern HTML, CSS & TypeScript',
        topics: ['Flexbox & Grid', 'DOM & Async JS', 'TypeScript types', 'Git workflows'],
        milestoneProject: 'Accessible Developer Portfolio with dark mode',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'React Ecosystem & State Architecture',
        topics: ['React hooks & context', 'React Router & forms', 'Tailwind design systems', 'API integration'],
        milestoneProject: 'Real-time Hackathon Team Finder Web App',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Full-Stack Systems & Edge Performance',
        topics: ['PostgreSQL & Prisma', 'JWT & RBAC security', 'WebSockets', 'Observability & Lighthouse 95+'],
        milestoneProject: 'Collaborative Live Code Review Platform',
      },
    ],
    recommendedResources: [
      { title: 'MDN Web Docs', type: 'Documentation', url: 'https://developer.mozilla.org/' },
      { title: 'React Official Documentation', type: 'Documentation', url: 'https://react.dev/' },
    ],
    projectIdeas: [
      { title: 'Campus Lost & Found Engine', difficulty: 'Beginner', description: 'Searchable item board with image tags.' },
      { title: 'Live Lecture Q&A Wall', difficulty: 'Intermediate', description: 'Upvoted real-time classroom question feed.' },
    ],
    coordinatorName: 'Rohan Kulkarni (Demo Lead)',
    coordinatorRole: 'Full-Stack Web Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    memberCount: 134,
    activeProjectsCount: 18,
  },
  {
    id: 'dom-app',
    slug: 'app-development',
    name: 'App Development',
    shortName: 'Mobile Apps',
    tagline: 'Cross-platform & native mobile experiences powered by on-device intelligence.',
    description:
      'Craft fluid iOS and Android apps using React Native, Flutter, Kotlin, offline-first sync, and CoreML/TFLite.',
    overview:
      'From gesture-driven UI to on-device ML inference, the App Development guild equips students to ship production mobile apps to real campus users.',
    iconName: 'Smartphone',
    accentColor: '#10B981',
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=80',
    technologies: ['React Native', 'Flutter', 'Expo', 'Kotlin', 'Swift', 'TensorFlow Lite'],
    whatYouLearn: [
      'Cross-platform component architecture & native navigation patterns',
      'Offline-first storage, background sync, and push notifications',
      '60fps animations, haptics, and mobile accessibility',
      'Integrating on-device AI models with camera & sensors',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Mobile UI & Navigation',
        topics: ['Expo / Flutter setup', 'Responsive layouts', 'Stack & tab routing', 'Local state'],
        milestoneProject: 'Campus Timetable & Attendance Tracker',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'APIs, Auth & Native Sensors',
        topics: ['Biometric auth', 'Camera & QR scanning', 'SQLite offline cache', 'Push alerts'],
        milestoneProject: 'Digital Event Check-In Companion App',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'On-Device AI & Store Release',
        topics: ['TFLite inference', 'Native modules', 'Performance profiling', 'App Store CI'],
        milestoneProject: 'AR Campus Wayfinder & Accessibility Reader',
      },
    ],
    recommendedResources: [
      { title: 'Expo & React Native Docs', type: 'Documentation', url: 'https://docs.expo.dev/' },
      { title: 'Flutter Codelabs', type: 'Course', url: 'https://docs.flutter.dev/codelabs' },
    ],
    projectIdeas: [
      { title: 'Shuttle Live Tracker', difficulty: 'Intermediate', description: 'Real-time campus bus telemetry app.' },
    ],
    coordinatorName: 'Meera Nair (Demo Lead)',
    coordinatorRole: 'Mobile Systems Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    memberCount: 74,
    activeProjectsCount: 9,
  },
  {
    id: 'dom-ds',
    slug: 'data-science',
    name: 'Data Science',
    shortName: 'Data Science',
    tagline: 'Statistical inference, interactive storytelling, and big-data pipelines.',
    description:
      'Turn noisy datasets into actionable decisions using Pandas, DuckDB, SQL, Plotly, and causal inference.',
    overview:
      'Data Science at ADS emphasizes rigorous exploratory analysis, statistical hypothesis testing, reproducible ETL pipelines, and clear visual communication.',
    iconName: 'BarChart3',
    accentColor: '#F59E0B',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    technologies: ['Python', 'Pandas', 'Polars', 'DuckDB', 'SQL', 'Tableau / Recharts'],
    whatYouLearn: [
      'Exploratory data analysis and anomaly detection',
      'SQL window functions, query tuning, and DuckDB analytics',
      'A/B testing, confidence intervals, and Bayesian reasoning',
      'Executive dashboards and data storytelling',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Data Wrangling & SQL',
        topics: ['Pandas & Polars', 'Relational SQL', 'Data cleaning', 'Matplotlib / Seaborn'],
        milestoneProject: 'Open Campus Library Usage Analysis',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'Statistics & Interactive BI',
        topics: ['Hypothesis testing', 'Time-series decomposition', 'Plotly / Streamlit', 'Feature stores'],
        milestoneProject: 'Interactive Placement & Skills Trend Observatory',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Causal Inference & Lakehouse Pipelines',
        topics: ['Apache Spark / dbt', 'Causal impact', 'Streaming telemetry', 'Data quality SLAs'],
        milestoneProject: 'Real-Time Sustainability & Water Telemetry Hub',
      },
    ],
    recommendedResources: [
      { title: 'Kaggle Learn Micro-Courses', type: 'Course', url: 'https://www.kaggle.com/learn' },
      { title: 'DuckDB Documentation', type: 'Documentation', url: 'https://duckdb.org/docs/' },
    ],
    projectIdeas: [
      { title: 'Transit Delay Analyzer', difficulty: 'Intermediate', description: 'Commute reliability heatmap across city routes.' },
    ],
    coordinatorName: 'Kabir Joshi (Demo Lead)',
    coordinatorRole: 'Data Analytics Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    memberCount: 82,
    activeProjectsCount: 8,
  },
  {
    id: 'dom-robotics',
    slug: 'robotics-and-iot',
    name: 'Robotics and IoT',
    shortName: 'Robotics & IoT',
    tagline: 'Embedded intelligence, ROS 2 autonomy, and connected cyber-physical hardware.',
    description:
      'Bridge silicon and software with ESP32, Raspberry Pi, ROS 2, SLAM navigation, and Edge AI sensors.',
    overview:
      'In our hardware lab, students wire microcontrollers, calibrate LiDAR and IMU sensors, simulate rovers in Gazebo, and deploy TinyML models directly onto edge boards.',
    iconName: 'Bot',
    accentColor: '#EF4444',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    technologies: ['ROS 2', 'C++', 'ESP32', 'Raspberry Pi', 'MQTT', 'TinyML'],
    whatYouLearn: [
      'Digital electronics, PWM motor control, and sensor fusion',
      'Embedded C++ / MicroPython & MQTT telemetry protocols',
      'ROS 2 nodes, URDF modeling, and SLAM autonomous mapping',
      'Edge computer vision & TinyML deployment',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Microcontrollers & Sensor Circuits',
        topics: ['ESP32 & GPIO', 'I2C / SPI / UART', 'MQTT telemetry', 'PCB basics'],
        milestoneProject: 'Smart Lab Air Quality & Occupancy Node',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'Kinematics & ROS 2 Foundations',
        topics: ['PID control', 'ROS 2 pub/sub', 'Gazebo simulation', 'OpenCV tracking'],
        milestoneProject: 'Autonomous Line & Obstacle Rover',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'SLAM, Swarm Robotics & Edge AI',
        topics: ['LiDAR SLAM', 'Kalman filtering', 'Jetson Nano inference', 'Fleet coordination'],
        milestoneProject: 'Autonomous Campus Delivery Bot Prototype',
      },
    ],
    recommendedResources: [
      { title: 'ROS 2 Humble Documentation', type: 'Documentation', url: 'https://docs.ros.org/' },
    ],
    projectIdeas: [
      { title: 'Solar Panel Tilt Optimizer', difficulty: 'Beginner', description: 'Dual-axis LDR tracking array.' },
    ],
    coordinatorName: 'Vikramaditya Rao (Demo Lead)',
    coordinatorRole: 'Robotics & Hardware Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    memberCount: 64,
    activeProjectsCount: 7,
  },
  {
    id: 'dom-sec',
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    shortName: 'Cybersecurity',
    tagline: 'Defensive engineering, ethical hacking, AppSec, and AI system hardening.',
    description:
      'Practice threat modeling, CTF exploitation, network forensics, zero-trust auth, and LLM security auditing.',
    overview:
      'The Cybersecurity guild builds security-first engineers through weekly Capture The Flag (CTF) labs, web vulnerability audits, cryptography workshops, and AI prompt-injection defense.',
    iconName: 'ShieldCheck',
    accentColor: '#EC4899',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
    technologies: ['Linux', 'Wireshark', 'Burp Suite', 'OWASP', 'Docker', 'Python'],
    whatYouLearn: [
      'OWASP Top 10 & API security hardening',
      'Network traffic analysis, DNS/TLS inspection, and forensics',
      'Binary analysis, reverse engineering, and CTF methodologies',
      'Securing AI pipelines against prompt injection and data poisoning',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Linux, Networking & Security Hygiene',
        topics: ['TCP/IP internals', 'Bash & permissions', 'Hashing & TLS', 'Basic CTFs'],
        milestoneProject: 'Hardened SSH & Firewall Lab Setup',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'Web AppSec & Vulnerability Assessment',
        topics: ['XSS / CSRF / SQLi defense', 'JWT security', 'Burp Suite workflows', 'SAST/DAST'],
        milestoneProject: 'Automated Security Header & Dependency Auditor',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Red/Blue Teaming & AI Security',
        topics: ['Threat hunting', 'Container escape defense', 'OWASP LLM Top 10', 'Incident response'],
        milestoneProject: 'LLM Guardrail & Prompt Injection Benchmark Suite',
      },
    ],
    recommendedResources: [
      { title: 'PortSwigger Web Security Academy', type: 'Course', url: 'https://portswigger.net/web-security' },
      { title: 'OWASP Top 10 Project', type: 'Documentation', url: 'https://owasp.org/www-project-top-ten/' },
    ],
    projectIdeas: [
      { title: 'Phishing URL Classifier', difficulty: 'Intermediate', description: 'Browser extension flagging suspicious domains.' },
    ],
    coordinatorName: 'Zoya Khan (Demo Lead)',
    coordinatorRole: 'AppSec & CTF Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    memberCount: 71,
    activeProjectsCount: 6,
  },
  {
    id: 'dom-cloud',
    slug: 'cloud-computing-and-devops',
    name: 'Cloud Computing and DevOps',
    shortName: 'Cloud & DevOps',
    tagline: 'Containers, Kubernetes, Infrastructure as Code, and resilient CI/CD automation.',
    description:
      'Automate global infrastructure using Docker, Kubernetes, Terraform, GitHub Actions, and observability stacks.',
    overview:
      'Learn how modern engineering teams ship reliably at scale. Members manage campus sandbox clusters, build zero-downtime pipelines, and monitor distributed microservices.',
    iconName: 'CloudCog',
    accentColor: '#06B6D4',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
    technologies: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS / GCP', 'Prometheus'],
    whatYouLearn: [
      'Containerization best practices & multi-stage Docker builds',
      'CI/CD automation with testing, linting, and artifact signing',
      'Kubernetes deployments, ingress, and autoscaling',
      'Infrastructure as Code with Terraform & observability with Grafana',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Linux, Git & Docker',
        topics: ['Containers vs VMs', 'Docker Compose', 'Reverse proxies (Nginx)', 'GitHub Actions'],
        milestoneProject: 'Containerized Full-Stack App with CI Pipeline',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'Cloud Architecture & IaC',
        topics: ['IAM least privilege', 'Terraform modules', 'Managed Postgres & S3', 'DNS & SSL'],
        milestoneProject: 'One-Command Terraform Staging Environment',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Kubernetes & SRE Observability',
        topics: ['Helm charts', 'HPA autoscaling', 'Prometheus + Grafana', 'Chaos testing'],
        milestoneProject: 'Self-Healing GPU Inference Cluster Simulation',
      },
    ],
    recommendedResources: [
      { title: 'Kubernetes Official Basics', type: 'Documentation', url: 'https://kubernetes.io/docs/tutorials/' },
    ],
    projectIdeas: [
      { title: 'Ephemeral PR Preview Runner', difficulty: 'Advanced', description: 'Spins up isolated preview environments per pull request.' },
    ],
    coordinatorName: 'Siddharth Menon (Demo Lead)',
    coordinatorRole: 'Cloud & SRE Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    memberCount: 68,
    activeProjectsCount: 8,
  },
  {
    id: 'dom-uiux',
    slug: 'ui-ux-and-graphics',
    name: 'UI/UX and Graphics',
    shortName: 'UI/UX & Design',
    tagline: 'Design systems, human-AI interaction, motion choreography, and visual identity.',
    description:
      'Craft intuitive user journeys, scalable Figma component tokens, 3D graphics, and accessible product interfaces.',
    overview:
      'Great technology demands extraordinary clarity. Our Design guild partners with engineering squads from day zero—conducting user research, prototyping in Figma, and building tokenized design systems.',
    iconName: 'Palette',
    accentColor: '#A855F7',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=80',
    technologies: ['Figma', 'Design Tokens', 'Framer', 'Spline 3D', 'Lottie', 'WCAG AA/AAA'],
    whatYouLearn: [
      'UX research, user flows, wireframing, and usability testing',
      'Typography hierarchy, color contrast systems, and spacing grids',
      'Component libraries, Figma variables, and developer handoff',
      'Micro-interactions, motion principles, and AI interface patterns',
    ],
    roadmap: [
      {
        level: 'Beginner',
        duration: 'Weeks 1–4',
        focus: 'Visual Hierarchy & Figma Fundamentals',
        topics: ['Auto-layout', 'Color & contrast', 'Typography scales', 'Iconography'],
        milestoneProject: 'Redesign a Campus Utility Mobile Screen',
      },
      {
        level: 'Intermediate',
        duration: 'Weeks 5–10',
        focus: 'Design Systems & Interactive Prototyping',
        topics: ['Component variants', 'Design tokens', 'User testing scripts', 'Micro-interactions'],
        milestoneProject: 'Multi-theme SaaS Design System in Figma',
      },
      {
        level: 'Advanced',
        duration: 'Weeks 11–16',
        focus: 'Human-AI UX & 3D Motion',
        topics: ['Streaming AI UI patterns', 'Spline / Rive motion', 'Accessibility audits', 'Design ops'],
        milestoneProject: 'End-to-End AI Copilot Workspace Case Study',
      },
    ],
    recommendedResources: [
      { title: 'Figma Learn Design Systems', type: 'Guide', url: 'https://help.figma.com/' },
      { title: 'Laws of UX', type: 'Guide', url: 'https://lawsofux.com/' },
    ],
    projectIdeas: [
      { title: 'ADS Brand & Component Kit', difficulty: 'Intermediate', description: 'Open-source Figma kit for student hackathons.' },
    ],
    coordinatorName: 'Ishita Kapoor (Demo Lead)',
    coordinatorRole: 'Product Design Lead',
    coordinatorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    memberCount: 79,
    activeProjectsCount: 11,
  },
];
