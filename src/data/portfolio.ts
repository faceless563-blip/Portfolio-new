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
  heroImageUrl: '/src/assets/images/hero_studio_lounge_1795720393291.jpg',
  heroImageAlt:
    'Warm dark architectural studio interior with a sculpted leather lounge chair and amber window light',
  studioCollageArtUrl: '/src/assets/images/art_studio_collage_1795724001228.jpg',
  studioCollageArtAlt:
    'Editorial geometric risograph illustration of sunlit architectural window frames, golden sun, and analog tape motif',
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
    title: 'IELTS Journey',
    subtitle: 'Language & Study Systems',
    imageUrl: '/src/assets/images/art_ielts_journey_1795723999741.jpg',
    imageAlt:
      'Geometric editorial illustration of soundwaves, arches, and study rhythm in cobalt blue, saffron yellow, and coral',
    projectId: 'ielts-journey',
    targetHref: '#work',
  },
  {
    id: 'strip-finance',
    title: 'Finance Tracker',
    subtitle: 'Earnings & Spending Ledger',
    imageUrl: '/src/assets/images/art_finance_tracker_1795723999773.jpg',
    imageAlt:
      'Mid-century geometric art print of golden ochre spheres, emerald columns, and slate waves on dark charcoal',
    projectId: 'finance-tracker',
    targetHref: '#work',
  },
  {
    id: 'strip-gst',
    title: 'GST Preparation Tracker',
    subtitle: 'Examination Progress',
    imageUrl: '/src/assets/images/art_gst_tracker_1795723999876.jpg',
    imageAlt:
      'Graphic art poster showing ascending geometric steps under a warm amber sun and botanical stems',
    projectId: 'gst-preparation-tracker',
    targetHref: '#work',
  },
  {
    id: 'strip-humanities',
    title: 'Humanities & Code',
    subtitle: 'English Literature · Python',
    imageUrl: '/src/assets/images/art_studio_collage_1795724001228.jpg',
    imageAlt:
      'Editorial illustration blending sunlit window architecture, botanical leaves, and studio craft',
    projectId: null,
    targetHref: '#about',
  },
  {
    id: 'strip-studio',
    title: 'Quiet Workspace',
    subtitle: 'Independent Study Environment',
    imageUrl: '/src/assets/images/hero_studio_lounge_1795720393291.jpg',
    imageAlt:
      'Moody architectural studio space illuminated by warm evening window light',
    projectId: null,
    targetHref: '#education',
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
  title: 'A Glimpse of the Craft',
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
    technologies: ['HTML', 'Web Development', 'Independent Study'],
    coverArtUrl: '/src/assets/images/art_ielts_journey_1795723999741.jpg',
    coverArtAlt:
      'Editorial Bauhaus cover illustration for IELTS Journey representing language, soundwaves, and steady arches',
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
    technologies: ['AI-Assisted Development', 'Google AI Studio', 'Web Application'],
    coverArtUrl: '/src/assets/images/art_finance_tracker_1795723999773.jpg',
    coverArtAlt:
      'Geometric editorial cover study for Finance Tracker showing golden spheres, emerald pillars, and structured waves',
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
    technologies: ['HTML', 'Basic Web Development', 'Study Workflow'],
    coverArtUrl: '/src/assets/images/art_gst_tracker_1795723999876.jpg',
    coverArtAlt:
      'Graphic editorial cover study for GST Preparation Tracker illustrating ascending study steps and warm sun',
    screenshotUrl: null,
    screenshotAlt: 'GST Preparation Tracker application screenshot placeholder',
    githubUrl: null,
    liveUrl: null,
  },
];

export const ABOUT_DATA = {
  index: '03',
  title: 'About Me',
  heading: 'Bridging humanistic study with practical independent programming.',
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
  },
];

export const SKILLS_LEARNING_DATA = {
  index: '05',
  title: 'Skills & Learning',
  heading: 'An honest foundation built through curiosity and structured practice.',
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
    { skill: 'Listening', score: formatBandScore(9.0) },
    { skill: 'Reading', score: formatBandScore(7.5) },
    { skill: 'Writing', score: formatBandScore(6.5) },
    { skill: 'Speaking', score: formatBandScore(6.5) },
  ] satisfies IeltsScoreItem[],
};

export const CONTACT_DATA = {
  index: '07',
  title: 'Contact',
  heading: "Let's connect.",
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
