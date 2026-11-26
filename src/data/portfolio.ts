import {
  formatBandScore,
  type EducationEntry,
  type ExhibitionPanel,
  type IeltsScoreItem,
  type ProjectItem,
} from '../utils/portfolio';

export const SITE_INFO = {
  wordmark: 'Soumya.',
  fullName: 'Soumya Sucharit Chatterjee',
  heroSolidLine: "Hey, I'm Soumya Sucharit Chatterjee,",
  heroOutlineLine: 'independent builder & continuous learner.',
  heroSubtitle:
    'B.A. (Honours) in English undergraduate exploring Python programming, practical web utilities, and AI-assisted software.',
  heroLocationLabel: 'Barishal, Bangladesh',
};

export const HERO_DISCIPLINES = [
  'Python Programming',
  'HTML & Web Structure',
  'Basic Web Development',
  'AI-Assisted Building',
  'Continuous Learning',
] as const;

export const EXHIBITION_STRIP_ITEMS: ExhibitionPanel[] = [
  {
    id: 'strip-ielts',
    index: '01',
    title: 'IELTS Journey',
    subtitle: 'Language & Study Systems',
    metricOrTag: '7.5',
    theme: 'cobalt',
    targetHref: '#work',
  },
  {
    id: 'strip-finance',
    index: '02',
    title: 'Finance Tracker',
    subtitle: 'Earnings & Spending Ledger',
    metricOrTag: 'AI',
    theme: 'emerald',
    targetHref: '#work',
  },
  {
    id: 'strip-gst',
    index: '03',
    title: 'GST Prep Tracker',
    subtitle: 'Examination Readiness',
    metricOrTag: '03',
    theme: 'saffron',
    targetHref: '#work',
  },
  {
    id: 'strip-humanities',
    index: '04',
    title: 'English Honours',
    subtitle: 'Barishal Govt. College',
    metricOrTag: 'B.A.',
    theme: 'coral',
    targetHref: '#about',
  },
  {
    id: 'strip-python',
    index: '05',
    title: 'MOOC.fi Python',
    subtitle: 'University of Helsinki',
    metricOrTag: 'PY',
    theme: 'cream-ink',
    targetHref: '#skills',
  },
];

export const NAVIGATION_ITEMS = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const INTRODUCTION_DATA = {
  index: '01',
  titleSolid: 'A Glimpse',
  titleOutline: 'of the Craft',
  lead: 'Curious about how thoughtful software can bring clarity to everyday study and personal routines.',
  body: 'I am an undergraduate student in English literature with an active interest in technology, programming, and building small, practical web applications. Working independently through structured online coursework and hands-on experimentation, I focus on learning fundamentals carefully and turning personal needs into clean, usable tools.',
};

/**
 * Central project registry.
 * Update screenshotUrl, githubUrl, or liveUrl here whenever application captures or deployments are ready.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ielts-journey',
    index: '01',
    title: 'IELTS Journey',
    shortDescription:
      'A web application created to track and support my IELTS preparation.',
    overview:
      'Designed as a focused personal workspace during IELTS Academic preparation, organizing daily practice routines across listening, reading, writing, and speaking without unnecessary distractions.',
    category: 'Web Development',
    focus: 'Exam Preparation Workspace',
    topicTone: 'academic',
    displayCode: '7.5',
    technologies: ['HTML', 'Web Development', 'Independent Study'],
    screenshotUrl: null,
    screenshotAlt: 'IELTS Journey application screenshot placeholder',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'finance-tracker',
    index: '02',
    title: 'Finance Tracker',
    shortDescription:
      'A web application for monitoring earnings, spending and savings. Developed using Google AI Studio.',
    overview:
      'Created to keep a clear, readable record of personal income, day-to-day expenses, and savings goals. Built through AI-assisted application development in Google AI Studio as an exploration of turning practical personal workflows into working software.',
    category: 'AI-Assisted',
    focus: 'Personal Finance Utility',
    topicTone: 'finance',
    displayCode: 'LEDGER',
    technologies: ['AI-Assisted Development', 'Google AI Studio', 'Web Application'],
    screenshotUrl: null,
    screenshotAlt: 'Finance Tracker application screenshot placeholder',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'gst-preparation-tracker',
    index: '03',
    title: 'GST Preparation Tracker',
    shortDescription:
      'A study-tracking application created to monitor preparation for an upcoming examination.',
    overview:
      'A structured personal study tracker built to break down syllabus topics, track revision progress, and maintain steady consistency ahead of examination dates.',
    category: 'Web Development',
    focus: 'Structured Study Tracker',
    topicTone: 'exam',
    displayCode: 'PACE',
    technologies: ['HTML', 'Basic Web Development', 'Study Workflow'],
    screenshotUrl: null,
    screenshotAlt: 'GST Preparation Tracker application screenshot placeholder',
    githubUrl: null,
    liveUrl: null,
  },
];

export const ABOUT_DATA = {
  index: '03',
  title: 'About Me',
  headingSolid: 'Bridging humanistic study',
  headingOutline: 'with practical programming.',
  portraitImageUrl: null as string | null,
  portraitCaption:
    'Portrait slot — awaiting uploaded reference photographs.',
  columns: [
    'My academic path started in science through secondary and higher secondary studies before leading me into the Department of English at Barishal Government College. Alongside formal university study, I developed a steady interest in how software is structured and built.',
    'Rather than rushing past fundamentals, I learn through independent projects and structured self-study—such as working through Python programming exercises and building small web tools that solve concrete needs in my own study and daily life.',
  ],
  principles: [
    {
      label: 'Learning Style',
      detail: 'Self-paced study grounded in foundational coursework and small prototypes.',
    },
    {
      label: 'Current Focus',
      detail: 'Combining Python basics, clean HTML/web structure, and AI-assisted building.',
    },
  ],
};

export const EDUCATION_DATA: EducationEntry[] = [
  {
    id: 'ssc',
    order: 1,
    period: '2018–2023',
    level: 'SSC',
    programme: 'Secondary School Certificate',
    institution: 'Sarikal Secondary School',
    streamOrDepartment: 'Science',
    resultOrStatus: 'GPA 4.78',
    accentColor: 'saffron',
  },
  {
    id: 'hsc',
    order: 2,
    period: '2023–2025',
    level: 'HSC',
    programme: 'Higher Secondary Certificate',
    institution: 'Amrita Lal Dey College',
    streamOrDepartment: 'Science',
    resultOrStatus: 'GPA 3.50',
    accentColor: 'coral',
  },
  {
    id: 'undergraduate',
    order: 3,
    period: '2025–Present',
    level: 'Undergraduate',
    programme: 'B.A. (Honours) in English',
    institution: 'Barishal Government College, National University of Bangladesh',
    streamOrDepartment: 'Department of English',
    resultOrStatus: 'Currently Enrolled',
    accentColor: 'cobalt',
  },
];

export const SKILLS_LEARNING_DATA = {
  index: '05',
  title: 'Skills & Learning',
  headingSolid: 'An honest foundation',
  headingOutline: 'built through practice.',
  areas: [
    {
      name: 'Python Programming',
      context: 'Core programming concepts, problem-solving exercises, and scripting fundamentals.',
    },
    {
      name: 'HTML',
      context: 'Semantic document structure, accessible markup, and clean content hierarchy.',
    },
    {
      name: 'Basic Web Development',
      context: 'Building straightforward browser-based interfaces for personal study and tracking.',
    },
    {
      name: 'AI-Assisted Application Development',
      context: 'Rapidly prototyping functional personal utilities using tools like Google AI Studio.',
    },
  ],
  coursework: {
    provider: 'University of Helsinki',
    title: 'MOOC.fi Python Programming',
    description:
      'Independent completion of structured exercises focused on programming logic, data structures, and clean problem decomposition.',
  },
};

export const IELTS_DATA = {
  index: '06',
  title: 'Language Proficiency',
  exam: 'IELTS Academic',
  overall: formatBandScore(7.5),
  breakdown: [
    { skill: 'Listening', score: formatBandScore(9.0), accent: 'cobalt' },
    { skill: 'Reading', score: formatBandScore(7.5), accent: 'emerald' },
    { skill: 'Writing', score: formatBandScore(6.5), accent: 'saffron' },
    { skill: 'Speaking', score: formatBandScore(6.5), accent: 'coral' },
  ] satisfies IeltsScoreItem[],
};

export const CONTACT_DATA = {
  index: '07',
  title: 'Contact',
  headingSolid: "Let's",
  headingOutline: 'connect.',
  invitation:
    'I welcome thoughtful conversations around learning, independent projects, literature, and building useful software.',
  email: 'moni071075@gmail.com',
  links: [
    {
      label: 'GitHub',
      handle: 'faceless563-blip',
      href: 'https://github.com/faceless563-blip',
    },
    {
      label: 'LinkedIn',
      handle: 'soumya-sucharit-chatterjee',
      href: 'https://www.linkedin.com/in/soumya-sucharit-chatterjee',
    },
  ],
};
