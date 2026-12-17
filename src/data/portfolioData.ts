export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web Development' | 'Interests';
  focus: string;
  monogram: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: 'Software' | 'AI & ML' | 'Web';
  shortDescription: string;
  detailedSummary: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface CertificationItem {
  id: string;
  title: string;
  domain: string;
  statusLabel: string;
}

export interface CustomLinksState {
  email: string;
  linkedin: string;
  github: string;
  projectUrls: Record<string, { github?: string; demo?: string }>;
  certificateAttachments: Record<string, { url?: string; imageData?: string; label?: string }>;
  profilePhoto?: string;
  resumeFile?: { name: string; dataUrl: string };
}

export const PERSONAL_INFO = {
  fullName: 'Himanshu Sekhar Sahoo',
  shortBrand: 'Himanshu S. Sahoo',
  title: 'Aspiring Software Developer | B.Tech CSE (AI & ML) Student',
  heroSubtitle: 'Aspiring Software Developer | AI & ML Enthusiast',
  college: 'GITA Autonomous College, Bhubaneswar, Odisha',
  degree: 'B.Tech – Computer Science Engineering (AI & ML)',
  location: 'Khaira, Balasore, Odisha, India',
  profileImage: '/assets/aistudio/image.jpg_556b703b.jpeg',
  heroSummary:
    "I'm a passionate Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy exploring new technologies, developing creative projects, improving my programming skills, and solving real-world problems through technology.",
  typingRoles: [
    'Software Developer',
    'AI & ML Enthusiast',
    'Web Developer',
    'Tech Explorer',
  ],
  identityPillars: [
    'Software Development Enthusiast',
    'Artificial Intelligence & Machine Learning Enthusiast',
    'Web Developer',
    'Programming Learner',
    'Technology Explorer',
  ],
  aboutParagraphs: [
    'I am Himanshu Sekhar Sahoo, a B.Tech Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at GITA Autonomous College.',
    'I am passionate about programming, software development, web technologies, and artificial intelligence.',
    'My goal is to become a skilled software developer and build innovative solutions that solve real-world problems.',
  ],
};

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Programming',
    focus: 'Structured programming, memory fundamentals, and algorithmic problem solving.',
    monogram: 'C',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    focus: 'Core scripting, data handling, and machine learning experimentation.',
    monogram: 'Py',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    focus: 'Object-oriented architecture, modular design, and application logic.',
    monogram: 'Jv',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    focus: 'Semantic document structure, accessible markup, and SEO foundations.',
    monogram: 'H5',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    focus: 'Responsive layouts, modern grid/flexbox systems, and visual polish.',
    monogram: 'C3',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Development',
    focus: 'Interactive interfaces, DOM manipulation, and client-side application state.',
    monogram: 'JS',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'Interests',
    focus: 'Exploring intelligent reasoning systems and practical AI applications.',
    monogram: 'AI',
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'Interests',
    focus: 'Predictive modeling, classification pipelines, and data-driven insights.',
    monogram: 'ML',
  },
  {
    id: 'swe',
    name: 'Software Development',
    category: 'Interests',
    focus: 'Designing reliable, maintainable software tailored to real-world workflows.',
    monogram: 'SD',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-management-system',
    index: '01',
    title: 'Student Management System',
    category: 'Software',
    shortDescription: 'A project designed to manage student information and records.',
    detailedSummary:
      'A structured software application built to organize, update, search, and maintain student academic profiles and institutional records with clarity and reliability.',
    technologies: ['Java', 'Python', 'Data Management', 'CRUD Workflows'],
    image: '/src/assets/images/project_student_management_1797518175502.jpg',
    imageAlt: 'Isometric interface artwork representing the Student Management System',
    featured: true,
  },
  {
    id: 'fake-news-detection',
    index: '02',
    title: 'Fake News Detection',
    category: 'AI & ML',
    shortDescription:
      'An AI/ML-based project exploring the identification of potentially misleading news.',
    detailedSummary:
      'An applied artificial intelligence and machine learning exploration focused on text preprocessing, feature extraction, and classification patterns to flag potentially misleading news articles.',
    technologies: ['Python', 'Machine Learning', 'Text Analysis', 'AI'],
    image: '/src/assets/images/project_fake_news_detection_1797518177178.jpg',
    imageAlt: 'Neural text verification visual representing Fake News Detection',
  },
  {
    id: 'student-grade-predictor',
    index: '03',
    title: 'Student Grade Predictor',
    category: 'AI & ML',
    shortDescription: 'A student-focused project for predicting academic grades.',
    detailedSummary:
      'A predictive analytics project designed for students to evaluate study indicators and estimate academic grade outcomes through structured regression and trend modeling.',
    technologies: ['Python', 'Machine Learning', 'Predictive Modeling'],
    image: '/src/assets/images/project_grade_predictor_1797518178711.jpg',
    imageAlt: 'Regression trend curve visualization representing the Student Grade Predictor',
  },
  {
    id: 'business-finance-tracker',
    index: '04',
    title: 'Business Finance Tracker',
    category: 'Web',
    shortDescription:
      'A project designed to organize and track business financial information.',
    detailedSummary:
      'A clean ledger and financial tracking application engineered to categorize entries, monitor balances, and present business cashflow records in an intuitive view.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Financial Organization'],
    image: '/src/assets/images/project_finance_tracker_1797518174697.jpg',
    imageAlt: 'Financial analytics ledger illustration representing the Business Finance Tracker',
  },
  {
    id: 'scientific-calculator',
    index: '05',
    title: 'Scientific Calculator',
    category: 'Web',
    shortDescription:
      'A calculator application for performing mathematical calculations.',
    detailedSummary:
      'An interactive mathematical computation tool supporting standard arithmetic alongside scientific functions, responsive keyboard inputs, and clear expression evaluation.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Mathematical Logic'],
    image: '/src/assets/images/project_scientific_calculator_1797518178737.jpg',
    imageAlt: 'Precision scientific calculator rendering representing the Scientific Calculator project',
  },
];

export const COMMUNITY_EXPERIENCE = {
  organization: 'CodeUdaan',
  role: 'Marketing Member',
  description:
    'Contributing to coding education initiatives, student engagement, technical content promotion, and community growth.',
  highlight:
    'Passionate about helping students take their first steps in programming, share learning resources, and explore emerging technology together.',
  focusAreas: [
    'Coding education initiatives and peer learning outreach',
    'Student engagement and campus developer community growth',
    'Technical content promotion across student networks',
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-python',
    title: 'Python Programming',
    domain: 'Programming Fundamentals & Applied Scripting',
    statusLabel: 'Certificate Placeholder',
  },
  {
    id: 'cert-java',
    title: 'Java Programming',
    domain: 'Object-Oriented Software Foundations',
    statusLabel: 'Certificate Placeholder',
  },
  {
    id: 'cert-c',
    title: 'C Programming',
    domain: 'Structured Logic & Systems Fundamentals',
    statusLabel: 'Certificate Placeholder',
  },
  {
    id: 'cert-html',
    title: 'HTML',
    domain: 'Semantic Web Architecture & Markup',
    statusLabel: 'Certificate Placeholder',
  },
  {
    id: 'cert-ml',
    title: 'Machine Learning',
    domain: 'Data Modeling & Predictive Intelligence',
    statusLabel: 'Certificate Placeholder',
  },
];
