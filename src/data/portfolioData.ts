export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  focus: string;
  description: string;
  accent: 'cyan' | 'indigo' | 'violet' | 'sky';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  detailedSummary: string;
  highlights: string[];
  tags: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
  screenshotPath: string;
  screenshotAlt: string;
  previewType: 'rippleos-arch' | 'budget-modules' | 'calculator-interactive';
  accent: 'cyan' | 'indigo' | 'violet';
}

export interface EducationItem {
  degree: string;
  institution: string;
  studyStatus: string;
  summary: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  detailNote: string;
  credentialPlaceholder: string;
  imagePlaceholder: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE = {
  name: 'Mohan A.',
  displayName: 'MOHAN A.',
  animatedRoles: [
    'Currently Learning Python Backend Development',
    'M.Tech CSE Student (Second Year)',
    'C • C++ • Python • Object-Oriented Programming',
  ],
  degree: 'M.Tech – Computer Science and Engineering',
  college: "St. Joseph's College of Engineering, OMR, Chennai.",
  studyStatus: 'Second Year',
  location: 'Chennai, India',
  careerInterest: 'Python Backend Development',
  learningStatus: 'Currently learning Python Backend Development',
  heroIntro:
    "Second-year M.Tech Computer Science and Engineering student at St. Joseph's College of Engineering, OMR, Chennai. Building a strong foundation in C, C++, Python, and Object-Oriented Programming while currently learning Python Backend Development.",
  aboutParagraphs: [
    "I am Mohan A., a second-year M.Tech Computer Science and Engineering student at St. Joseph's College of Engineering, OMR, Chennai.",
    'My confirmed programming foundation includes C, C++, Python, and Object-Oriented Programming (OOP), focusing on writing clean, modular, and maintainable code.',
    'My career interest is Python Backend Development, and I am currently learning Python Backend Development alongside building practical academic and personal projects.',
  ],
  email: 'mohandmi0098@gmail.com',
  githubProfile: 'https://github.com/Mohan-coder1',
  linkedinProfile: 'https://www.linkedin.com/in/mohan-a-215924381',
  resumePath: `${import.meta.env.BASE_URL}resume/Mohan_A_Resume.pdf`,
  hasResumePdf: typeof __HAS_RESUME_PDF__ !== 'undefined' ? __HAS_RESUME_PDF__ : false,
} as const;

export const SKILLS: readonly SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Confirmed Skill',
    focus: 'Procedural & Systems Foundations',
    description: 'Structured programming, control flow, pointers, and foundational memory concepts.',
    accent: 'cyan',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Confirmed Skill',
    focus: 'Object-Oriented & Problem Solving',
    description: 'Classes, modular design, standard containers, and structured algorithmic coding.',
    accent: 'sky',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Confirmed Skill',
    focus: 'Core Language & Backend Learning',
    description: 'Clean readable syntax, scripting, problem solving, and current backend development learning.',
    accent: 'indigo',
  },
  {
    id: 'oop',
    name: 'Object-Oriented Programming (OOP)',
    category: 'Confirmed Skill',
    focus: 'Modular Software Structure',
    description: 'Encapsulation, inheritance, polymorphism, and abstraction applied in C++ and Python.',
    accent: 'violet',
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'rippleos',
    title: 'RIPPLEOS – Consequence Simulation Platform',
    subtitle: 'Separate Frontend & Backend Architecture',
    description:
      'A software platform for consequence simulation, with a separate frontend and backend architecture.',
    detailedSummary:
      'RIPPLEOS – Consequence Simulation Platform is organized with an independent React and TypeScript frontend alongside a separate Python backend and PostgreSQL database layer.',
    highlights: [
      'Separate frontend application and backend service architecture',
      'Built with React and TypeScript on the client side',
      'Backend powered by Python with PostgreSQL persistence',
    ],
    tags: ['React', 'TypeScript', 'Python', 'PostgreSQL'],
    githubUrl: 'https://github.com/Mohan-coder1/RIPPLEOS-Consequence-Simulation-Platform',
    liveDemoUrl: null,
    screenshotPath: `${import.meta.env.BASE_URL}images/rippleos-preview.svg`,
    screenshotAlt: 'RIPPLEOS separate frontend and backend architecture preview graphic',
    previewType: 'rippleos-arch',
    accent: 'cyan',
  },
  {
    id: 'simple-budget-planner',
    title: 'Simple Budget Planner',
    subtitle: 'Personal Finance Record Management',
    description:
      'A personal budget management application for managing financial records and tracking income, expenses, budgets and goals.',
    detailedSummary:
      'A personal budget management application structured around six core modules—Accounts, Expenses, Income, Budgets, Goals, and Dashboard—built with React, Vite, Django REST Framework, and PostgreSQL.',
    highlights: [
      'Core modules: Accounts, Expenses, Income, Budgets, Goals, Dashboard',
      'Frontend structured with React and Vite',
      'Backend API powered by Django REST Framework and PostgreSQL',
    ],
    tags: ['React', 'Vite', 'Django REST Framework', 'PostgreSQL'],
    githubUrl: null,
    liveDemoUrl: null,
    screenshotPath: `${import.meta.env.BASE_URL}images/budget-planner-preview.svg`,
    screenshotAlt: 'Simple Budget Planner module architecture preview graphic',
    previewType: 'budget-modules',
    accent: 'indigo',
  },
  {
    id: 'scientific-calculator',
    title: 'Advanced Scientific Calculator',
    subtitle: 'HTML, CSS & JavaScript',
    description:
      'A responsive scientific calculator developed using HTML, CSS and JavaScript.',
    detailedSummary:
      'A responsive scientific calculator built with HTML, CSS, and JavaScript featuring scientific and arithmetic operations, keyboard support, DEG/RAD angle modes, calculation history, and multiple visual themes.',
    highlights: [
      'Scientific operations and arithmetic operations with DEG/RAD modes',
      'Full keyboard support and persistent calculation history',
      'Multiple themes and responsive interface design',
    ],
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Mohan-coder1/CodeAlpha_Calculator',
    liveDemoUrl: 'https://mohan-coder1.github.io/CodeAlpha_Calculator/',
    screenshotPath: `${import.meta.env.BASE_URL}images/calculator-preview.svg`,
    screenshotAlt: 'Advanced Scientific Calculator dark glassmorphic interface preview',
    previewType: 'calculator-interactive',
    accent: 'violet',
  },
];

export const EDUCATION: readonly EducationItem[] = [
  {
    degree: 'M.Tech – Computer Science and Engineering',
    institution: "St. Joseph's College of Engineering, OMR, Chennai.",
    studyStatus: 'Second Year',
    summary:
      "Currently in the second year of the M.Tech Computer Science and Engineering program at St. Joseph's College of Engineering, OMR, Chennai, building strong programming fundamentals and learning Python Backend Development.",
  },
];

export const CERTIFICATIONS: readonly CertificationItem[] = [
  {
    id: 'infosys-java',
    title: 'Infosys Springboard – Java Fundamentals',
    issuer: 'Infosys Springboard',
    detailNote: 'Java Fundamentals certification entry.',
    credentialPlaceholder: 'Certificate ID & issue date: [Placeholder — Update when available]',
    imagePlaceholder: 'Certificate preview placeholder — upload certificate image later',
  },
  {
    id: 'coursera',
    title: 'Coursera – Exact course title not yet provided.',
    issuer: 'Coursera',
    detailNote: 'Exact Coursera course title pending update.',
    credentialPlaceholder: 'Course title, ID & date: [Placeholder — Update when available]',
    imagePlaceholder: 'Certificate preview placeholder — upload certificate image later',
  },
  {
    id: 'nasscom-python',
    title: 'NASSCOM / FutureSkills Prime – Python Development.',
    issuer: 'NASSCOM / FutureSkills Prime',
    detailNote: 'Python Development certification entry.',
    credentialPlaceholder: 'Certificate ID & issue date: [Placeholder — Update when available]',
    imagePlaceholder: 'Certificate preview placeholder — upload certificate image later',
  },
];
