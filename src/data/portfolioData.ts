import { Project, EducationItem, CertificationItem, SkillCategory } from '../types/portfolio';
import avatarImg from '../assets/images/dhanush_avatar_1791868915806.jpg';
import mediqueueImg from '../assets/images/mediqueue_preview_1791868942978.jpg';
import iomtImg from '../assets/images/iomt_preview_1791868969630.jpg';
import fullstackImg from '../assets/images/fullstack_preview_1791868998278.jpg';

export const PERSONAL_INFO = {
  name: 'DHANUSH MANGALI',
  title: 'PYTHON FULL STACK DEVELOPER',
  subtitle: 'CSE Engineer & AI Systems Architect',
  phone: '+91 8639968834',
  email: 'dhanush.mangali.nayee@gmail.com',
  location: 'Telangana, India',
  linkedinUrl: 'https://linkedin.com/in/dhanush-mangali-nayee',
  linkedinHandle: 'dhanush-mangali-nayee',
  githubUrl: 'https://github.com/Dhanushnayee',
  githubHandle: 'Dhanushnayee',
  avatar: avatarImg,
  status: 'Open to Work • Full-Time / Internships',
  bio: `Computer Science Engineering student and aspiring Python Full Stack Developer with deep hands-on expertise across Python, React.js, SQL/DBMS, REST APIs, and AI-enabled systems. Passionate about architecting mission-critical platforms in healthcare intelligence, IoMT real-time telemetry, and secure cloud ecosystems.`,
  careerObjective: `To start and grow a professional career in Python full-stack and software development by applying programming, web development, React.js, Python, SQL, databases and AI application concepts while continuously learning modern technologies and contributing to reliable, scalable and user-focused software solutions.`,
  masterSpeechTranscript: [
    "Hello and welcome! I am Dhanush Mangali.",
    "I'm a Python Full Stack Developer and Computer Science Engineer from Abdul Kalam Institute of Technological and Sciences.",
    "My focus centers on high-performance web systems, AI-enabled healthcare automation like MediQueue AI, and cloud-centric Internet of Medical Things.",
    "Explore my live 3D portfolio below, interact with the neural shader environment, and let's build something extraordinary together!"
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'mediqueue-ai',
    title: 'MediQueue AI',
    tagline: 'Smart Healthcare Queue & Appointment Intelligence System',
    category: 'AI & Healthcare',
    description: 'An intelligent hospital operations platform engineering patient appointments, triage queues, and multi-department workflow management for doctors, patients, and staff.',
    longDescription: 'MediQueue AI addresses patient overcrowding and chaotic hospital reception workflows by deploying real-time triage scoring and predictive queue scheduling. The platform streamlines patient intake, gives doctors instant clinical queue visibility, and empowers patients with live smartphone queue telemetry and estimated consultation wait times.',
    image: mediqueueImg,
    tags: ['Python', 'React.js', 'REST APIs', 'SQL / DBMS', 'AI Triage', 'Queue Telemetry'],
    features: [
      'Engineered complete healthcare operations platform concept for patient appointment, triage queue, and doctor workflow management.',
      'Responsive, user-friendly web interface for desktop and mobile users with clear navigation and efficient clinical UX.',
      'Integrated frontend UI, robust backend services, relational databases, REST APIs, and role-based authentication (Patients, Doctors, Admins).',
      'Intelligent scheduling algorithms aimed at cutting wait times by up to 45% and reducing administrative overhead.',
      'Live queue tracking notifications and real-time appointment status updates.'
    ],
    architecture: {
      frontend: 'React.js, Tailwind CSS, Responsive DOM State Management',
      backend: 'Python (FastAPI / Flask Architecture), RESTful API Endpoints',
      database: 'SQL / Relational DBMS with strict schema indexing',
      security: 'Role-Based Access Control (RBAC), JWT Authentication',
      protocols: 'REST APIs, JSON payloads, Event Polling / WebSockets'
    },
    metrics: [
      { label: 'Wait Time Reduction', value: '45%' },
      { label: 'Admin Overhead Saved', value: '60%' },
      { label: 'Concurrent Queues', value: '50+' },
      { label: 'Avg Latency', value: '< 80ms' }
    ],
    githubUrl: 'https://github.com/Dhanushnayee',
    liveDemoUrl: 'https://github.com/Dhanushnayee',
    highlights: [
      'Multi-stakeholder portal: Patient Booking, Doctor Consultation Room, Hospital Admin Panel',
      'Dynamic estimated time of arrival (ETA) calculation algorithm',
      'Zero-wait check-in with digital token dispatch'
    ]
  },
  {
    id: 'iomt-smart-healthcare',
    title: 'Cloud-Centric IoMT Smart Healthcare',
    tagline: 'Secure Internet of Medical Things Real-Time Telemetry',
    category: 'Cloud & IoMT',
    description: 'A cloud-centric IoMT solution capturing continuous biometric sensor telemetry, providing encrypted transmission to cloud infrastructure for real-time patient monitoring.',
    longDescription: 'Engineered to overcome remote patient monitoring obstacles and healthcare data security challenges. The platform interfaces with vital sign sensors (heart rate, SpO2, blood pressure, body temperature), transmits continuous telemetry through secure edge gateways, and maintains end-to-end cryptographic confidentiality.',
    image: iomtImg,
    tags: ['IoMT', 'Python', 'Cloud Telemetry', 'Data Privacy', 'Encryption', 'Real-Time Monitoring'],
    features: [
      'Designed a cloud-centric IoMT healthcare architecture for real-time patient telemetry using connected wearable sensors.',
      'Captured health information through sensors and transmitted data to cloud infrastructure for persistent storage and observation.',
      'Enabled secure remote access for doctors to observe live vitals and expedite clinical decision-making during emergencies.',
      'Applied robust authentication, end-to-end data encryption, and HIPAA-aligned privacy practices to guard sensitive health records.',
      'Addressed network intermittency, edge packet buffering, and data stream integrity across remote care settings.'
    ],
    architecture: {
      frontend: 'React.js Real-Time Telemetry Dashboard with dynamic ECG/Vital Canvas graphs',
      backend: 'Python High-Throughput Stream Processor & Ingestion Pipeline',
      database: 'Time-Series & Relational SQL Store for patient longitudinal records',
      security: 'AES-256 Cloud Encryption, TLS 1.3 in-transit, Token-based Device Auth',
      protocols: 'MQTT / HTTP REST API / WebSocket Telemetry Streaming'
    },
    metrics: [
      { label: 'Sensor Data Ingestion', value: '1.2k/sec' },
      { label: 'Data Encryption', value: 'AES-256' },
      { label: 'Telemetry Delay', value: '< 120ms' },
      { label: 'System Uptime', value: '99.9%' }
    ],
    githubUrl: 'https://github.com/Dhanushnayee',
    liveDemoUrl: 'https://github.com/Dhanushnayee',
    highlights: [
      'Automated critical anomaly detection with instant physician alarm thresholds',
      'Offline-tolerant gateway buffer handling connection dropouts gracefully',
      'Interactive vitals time-series playback for diagnostic reviews'
    ]
  },
  {
    id: 'python-fullstack-core',
    title: 'Python Neural API & Full-Stack Core',
    tagline: 'Microservices Framework & AI Gateway Infrastructure',
    category: 'Full Stack & APIs',
    description: 'A comprehensive full-stack ecosystem demonstrating clean architecture, asynchronous Python backend services, SQL query optimization, and modern React interfaces.',
    longDescription: 'Built as Dhanush’s primary full-stack development core engine showcasing modular Python patterns, object-oriented software engineering principles, automated test coverage, and seamless integration between React frontends and scalable database architectures.',
    image: fullstackImg,
    tags: ['Python 3.12', 'React.js', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'REST API Architecture'],
    features: [
      'Designed modular, maintainable microservice architecture adhering to SOLID design principles.',
      'Built high-efficiency SQL queries and relational models with CRUD optimization and connection pooling.',
      'Implemented robust token authentication, rate limiting, and defensive input validation schemas.',
      'Engineered interactive frontend clients using React.js with optimistic UI updates and responsive layouts.',
      'Integrated AI service wrappers for NLP and computer vision inference pipelines.'
    ],
    architecture: {
      frontend: 'React.js, Modern ES6+, Motion animations, Tailwind CSS',
      backend: 'Python (FastAPI / Flask / Django core patterns), Pydantic schemas',
      database: 'PostgreSQL / SQLite with automated migrations and indexes',
      security: 'Bcrypt password hashing, JWT bearer tokens, CORS protection',
      protocols: 'RESTful API v1 specifications, OpenAPI / Swagger documentation'
    },
    metrics: [
      { label: 'API Response Time', value: '24ms' },
      { label: 'Query Speedup', value: '3.4x' },
      { label: 'Test Coverage', value: '92%' },
      { label: 'Endpoints', value: '35+' }
    ],
    githubUrl: 'https://github.com/Dhanushnayee',
    liveDemoUrl: 'https://github.com/Dhanushnayee',
    highlights: [
      'Automated OpenAPI interactive documentation explorer',
      'Database connection pooling with zero-downtime schema evolution',
      'Reusable React component library with tailored cyber-glass aesthetics'
    ]
  }
];

export const TECHNICAL_SKILLS: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    iconName: 'Layout',
    description: 'Crafting responsive, performant, and interactive web interfaces with modern frameworks.',
    skills: [
      { name: 'React.js', level: 90, tag: 'Component Architecture & Hooks' },
      { name: 'JavaScript (ES6+)', level: 92, tag: 'Modern Async & Event Loop' },
      { name: 'HTML5 & Semantic DOM', level: 95, tag: 'Clean Web Standards' },
      { name: 'CSS3 & Tailwind CSS', level: 94, tag: 'Responsive & Cyber Styling' },
      { name: 'UI / UX Development', level: 88, tag: 'User-Centric Design' },
      { name: 'DOM & Form State', level: 90, tag: 'Validation & Event Handling' },
    ]
  },
  {
    title: 'Python & Backend',
    iconName: 'Server',
    description: 'Architecting resilient server-side applications, REST APIs, and business logic pipelines.',
    skills: [
      { name: 'Python Core & OOP', level: 94, tag: 'Object-Oriented Programming' },
      { name: 'REST API Concepts', level: 92, tag: 'Endpoints, Status Codes, JSON' },
      { name: 'Backend Architecture', level: 88, tag: 'Microservices & MVC' },
      { name: 'Frontend-Backend Sync', level: 90, tag: 'Full-Stack Data Flow' },
      { name: 'FastAPI / Flask Patterns', level: 86, tag: 'Routing, Dependency Injection' },
      { name: 'Authentication Workflows', level: 89, tag: 'JWT, Session & Security' },
    ]
  },
  {
    title: 'Databases & Storage',
    iconName: 'Database',
    description: 'Relational data modeling, query optimization, and structured database management.',
    skills: [
      { name: 'SQL & Query Design', level: 90, tag: 'Joins, Aggregates & Subqueries' },
      { name: 'DBMS Fundamentals', level: 91, tag: 'ACID, Transactions & Keys' },
      { name: 'Relational Database Concepts', level: 92, tag: 'Entity-Relationship Schemas' },
      { name: 'CRUD Operations', level: 95, tag: 'High-Performance Mutations' },
      { name: 'Data Integrity & Normalization', level: 88, tag: '1NF, 2NF, 3NF & Constraints' },
      { name: 'Database Fundamentals', level: 90, tag: 'Indexing & Performance' },
    ]
  },
  {
    title: 'AI & Emerging Systems',
    iconName: 'Cpu',
    description: 'Deploying intelligence into web products, telemetry systems, and automated workflows.',
    skills: [
      { name: 'AI Applications & Integrations', level: 88, tag: 'Prompt Engineering & SDKs' },
      { name: 'AI-Enabled Systems', level: 86, tag: 'Intelligent Decision Logic' },
      { name: 'Real-Time Monitoring', level: 89, tag: 'IoMT Telemetry & Sensor Feeds' },
      { name: 'IoMT Infrastructure', level: 87, tag: 'Connected Medical Devices' },
      { name: 'Data Security & Encryption', level: 85, tag: 'Privacy in Cloud Systems' },
    ]
  },
  {
    title: 'Developer Tools & Practices',
    iconName: 'Terminal',
    description: 'Version control, software lifecycle methodologies, and professional dev tooling.',
    skills: [
      { name: 'Git & GitHub', level: 92, tag: 'Branching, PRs, Version Control' },
      { name: 'VS Code Workflow', level: 95, tag: 'Extensions, Debuggers, Profilers' },
      { name: 'Debugging & Diagnostics', level: 90, tag: 'Network, Console, Profiling' },
      { name: 'Responsive Web Standards', level: 94, tag: 'Mobile-First Fluid Breakpoints' },
      { name: 'Software Testing Basics', level: 84, tag: 'Unit Tests & Code Verification' },
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B. Tech — Computer Science and Engineering',
    institution: 'Abdul Kalam Institute of Technological and Sciences',
    period: '2023 – 2027',
    score: '84.2%',
    details: 'Specializing in Computer Science Engineering, object-oriented architectures, algorithms, full-stack software development, database systems, and AI integration.',
    badge: 'Undergraduate Program'
  },
  {
    degree: 'Intermediate — MPC (Mathematics, Physics, Chemistry)',
    institution: 'MJPTBCWREIS',
    period: '2021 – 2023',
    score: '96.4%',
    details: 'Outstanding academic excellence in higher secondary STEM curriculum with honors in mathematical reasoning and computational logic.',
    badge: 'Merit Distinction'
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'MJPTBCWREIS',
    period: '2020',
    score: '100% (GPA 10.0)',
    details: 'Graduated with a perfect 100% top score across all board subjects, establishing strong foundations in quantitative analytical problem solving.',
    badge: 'Perfect 100% Score'
  }
];

export const TRAININGS_AND_WORKSHOPS = [
  {
    title: 'Python Full Stack Development with AI',
    organization: '10000 Coders',
    duration: '6 Months (Intensive)',
    description: 'Comprehensive 6-month immersive bootcamp covering Python core to advanced, React frontend ecosystem, SQL database modeling, RESTful API architecture, and production AI application workflows.'
  },
  {
    title: 'Online Web Development with AI Training',
    organization: 'Internshala Training',
    duration: '8 Weeks',
    description: 'Structured training focused on full-stack web technologies, modern responsive user interfaces, DOM APIs, and integrating artificial intelligence capabilities into modern web applications.'
  },
  {
    title: 'Online Python for AI Training',
    organization: 'Nextera Unitech',
    duration: '3 Weeks',
    description: 'Specialized intensive program on Python for AI algorithms, data structures, automation scripting, and machine intelligence fundamentals.'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Course Completion Certificate — Web Development with AI',
    issuer: 'Schoolverse Educare Private Limited',
    skillsLearned: ['Full Stack Web Development', 'AI Tooling', 'Modern Frontend Architecture']
  },
  {
    title: 'Course Completion Certificate — Web Development with AI',
    issuer: 'Internshala',
    skillsLearned: ['React.js Development', 'REST APIs', 'AI Workflow Automation']
  },
  {
    title: 'Certification — Python for AI',
    issuer: 'Nextera Unitech',
    skillsLearned: ['Python Object-Oriented Design', 'AI Algorithms', 'Data Processing']
  }
];

export const INTERESTS = [
  { name: 'AI & Emerging Technologies', desc: 'Exploring generative models, agentic workflows, and next-gen developer tools' },
  { name: 'Everyday AI Utilization', desc: 'Integrating smart automated tooling into daily productivity and coding loops' },
  { name: 'Reading Books', desc: 'Immersing in technological progress, engineering leadership, and science literature' },
  { name: 'Playing Board Games', desc: 'Sharpening tactical strategy, game theory, and multi-step foresight' }
];
