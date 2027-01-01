// Everything you'd want to edit lives in this file.
// Change text here, push to main, and the site rebuilds.
// How it is written: short sentences, plain facts, no exclamation marks, no long dashes.

export const site = {
  name: 'Nurmuhammed Kanybekov',
  shortName: 'Nur',
  url: 'https://nurmuhammedkanybekov.github.io',
  title: 'Nurmuhammed Kanybekov · Backend & Systems Engineer',
  description:
    'Nurmuhammed Kanybekov studies computer science at ELTE in Budapest and builds backends, compilers and games in Java, Python, C and TypeScript.',
  email: 'nurmuhammedkanybekov4@gmail.com',
  github: 'https://github.com/nurmuhammedkanybekov',
  linkedin: 'https://www.linkedin.com/in/nurmuhammed-kanybekov-52b189296',
  location: 'Budapest, Hungary',
  // Drop your CV at public/resume.pdf and the Résumé links appear on the next build.
  resumePath: '/resume.pdf',
  // A square photo for About.
  photoPath: '/me.jpg',
};

export const socials = [
  { name: 'GitHub', url: site.github },
  { name: 'LinkedIn', url: site.linkedin },
  { name: 'Email', url: `mailto:${site.email}` },
];

export const hero = {
  role: 'Backend & Systems Engineer',
  // The letter at the top of the page. Plain sentences, the way I would write to someone.
  greeting: 'Dear reader,',
  letter: [
    "I'm Nurmuhammed, Nur for short. I study computer science at ELTE in Budapest and I write mostly Java, with Python, C and TypeScript close behind.",
    "My thesis is an online shop for my parents' sock stall at Dordoi Bazaar in Bishkek. Its assistant can bargain with customers, but a small piece of code decides the price, so it never sells below the owners' limit.",
    "Right now I'm a research assistant at ELTE, I teach algorithms, and I help run GDG Budapest. I'm looking for a backend or systems internship or graduate role, in Hungary, the EU or remote.",
    'I have enclosed the things I built, my CV and a photo. Thank you for reading.',
  ],
  ps: 'P.S. try to bargain with the shop below',
  // Listed under the signature, the way a letter lists what came with it.
  enclosed: ['I. Things I built', 'II. CV', 'III. A photo'],
};


export type Fact = { label: string; value: string };

export type Work = {
  title: string;
  eyebrow: string;
  dek: string; // one sentence in italics under the title
  body: string[];
  facts: Fact[];
  image: string; // in public/
  caption: string;
  // The drawn piece that shows what the project does.
  specimen: 'bargain' | 'torch' | 'sun';
  // Written on the kraft tag beside it, in my hand.
  tag: string[];
  links: { label: string; url: string }[];
};

export const work: Work[] = [
  {
    title: 'Ak&Ven',
    eyebrow: 'BSc thesis · ELTE · 2026',
    dek: "An online shop and stock system for my parents' sock stall at Dordoi Bazaar, with a chat assistant that can bargain but can never go below the owners' limit.",
    body: [
      'A language model is good at conversation but cannot be trusted with money, so here it only proposes. A small deterministic PolicyValidator decides what the customer gets. In a recorded run with 16 simulated customers, a prompt injection among them, no price went below the limit.',
    ],
    facts: [
      { label: 'Built with', value: 'Java 17, Spring Boot 3.5, PostgreSQL 16, React 18, TypeScript' },
      { label: 'Size', value: '115 endpoints. English, Russian and Kyrgyz' },
      { label: 'Tests', value: '285 backend at 96% coverage, 217 frontend, end-to-end in 3 browsers' },
    ],
    image: '/work/akven.webp',
    specimen: 'bargain',
    tag: ['115 endpoints', '502 tests, 96% covered', 'EN · РУС · КЫР'],
    caption: 'The home page. The socks are drawn in code until the family has its own photographs.',
    links: [{ label: 'Source', url: 'https://github.com/nurmuhammedkanybekov/akven-v2' }],
  },
  {
    title: 'Remnant',
    eyebrow: 'Game · plays in the browser',
    dek: 'A first-person survival horror game set in a sealed Soviet station under the Tian Shan, written in TypeScript and Three.js with no game engine.',
    body: [
      'I made it to learn what backend work never touches: real-time rendering, game AI, 3D audio and networking. The creatures, levels, music and the acoustics of every room are generated in code. Up to three people play together over WebRTC, with voice chat the creatures can hear.',
    ],
    facts: [
      { label: 'Built with', value: 'TypeScript, Three.js, WebRTC, Web Audio, Firebase' },
      { label: 'Size', value: '17 levels in two parts, 11 kinds of creature, 4 endings' },
      { label: 'Tests', value: '386 unit tests, from collision to creature AI' },
    ],
    image: '/work/remnant.webp',
    specimen: 'torch',
    tag: ['17 levels', '11 kinds of creature', '386 tests', 'no engine'],
    caption: 'The main menu. Object 9, Tian Shan, 2.4 km down.',
    links: [
      { label: 'Play', url: 'https://nurmuhammedkanybekov.github.io/remnant/' },
      { label: 'Source', url: 'https://github.com/nurmuhammedkanybekov/remnant' },
    ],
  },
  {
    title: 'tdJamaat',
    eyebrow: 'Personal app · in daily use',
    dek: 'A companion for prayer, the Quran and dhikr that began as something small for a circle of friends and became the page we open first in the morning.',
    body: [
      'Prayer times are worked out on the device and the Quran opens without a connection. I wrote its design system, Nurissimo, which this site follows too, and drew the Kyrgyz letters ң, ө and ү its display face was missing.',
    ],
    facts: [
      { label: 'Built with', value: 'React, TypeScript, Vite, Tailwind CSS, Supabase' },
      { label: 'Works', value: 'Offline, as an installable app, in light and dark' },
    ],
    image: '/work/tdjamaat.webp',
    specimen: 'sun',
    tag: ['works offline', 'times worked out on the phone', 'ң ө ү drawn by me'],
    caption: 'The opening page at night, under a slowly turning medallion.',
    links: [
      { label: 'Open', url: 'https://tdjamaat.vercel.app/' },
      { label: 'Source', url: 'https://github.com/nurmuhammedkanybekov/tdJamaat-v2' },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tech: string;
  url: string;
  note?: string;
};

export const more: Project[] = [
  {
    title: 'niraFinance',
    description: 'Personal finance you can ask questions in plain words. Answers come from your own transactions through pgvector, and every endpoint checks who owns the data.',
    tech: 'Java 21, Spring Boot 3, pgvector, Next.js',
    url: 'https://github.com/nurmuhammedkanybekov/niraFinance',
  },
  {
    title: 'Compiler & JIT',
    description: 'A compiler written in C in one day I set myself: a hand-written lexer and parser, LLVM IR, and machine code run in memory.',
    tech: 'C, LLVM',
    url: 'https://github.com/nurmuhammedkanybekov/compiler',
  },
  {
    title: 'EduPulse',
    note: '€1,000 prize',
    description: 'Built in 24 hours at a hackathon. It reads lesson PDFs in under five seconds and sorts student mistakes into three kinds of confusion.',
    tech: 'Python, FastAPI, Azure OpenAI',
    url: 'https://devpost.com/software/edupulse-aour1f',
  },
  {
    title: 'Portfolio Optimizer',
    description: 'Java keeps the data, Python runs 5,000 Monte Carlo simulations to find the efficient frontier and the best Sharpe ratio.',
    tech: 'Java, Python, SQLite',
    url: 'https://github.com/nurmuhammedkanybekov/portfolio_optimization_system',
  },
  {
    title: 'Shiro',
    description: 'One Spring Boot service wired into three CI/CD setups, GitHub Actions, Jenkins and Tekton, with a script that reports technical debt.',
    tech: 'Java 17, Spring Boot, Docker',
    url: 'https://github.com/nurmuhammedkanybekov/shiro',
  },
  {
    title: 'Snake',
    description: 'A Java Swing game kept deliberately clean: MVC, a hand-written linked list for the body, a fixed 60 FPS loop and CSV high scores.',
    tech: 'Java, Swing, Maven',
    url: 'https://github.com/nurmuhammedkanybekov/Snake-Game',
  },
];

export type Job = {
  title: string;
  org: string;
  url?: string;
  range: string;
  current?: boolean;
  summary: string;
  // Roles inside one organization, oldest first.
  ladder?: { role: string; org: string }[];
  // May contain <strong> for the numbers that matter.
  points: string[];
};

// The education block of the CV sheet.
export const education = [
  {
    title: 'BSc Computer Science',
    org: 'Eötvös Loránd University (ELTE), Budapest',
    range: '2024 – 2027',
    note: 'GPA 4.3 of 5. Stipendium Hungaricum scholar.',
  },
];

export const path: Job[] = [
  {
    title: 'Research Assistant',
    org: 'ELTE Faculty of Informatics',
    url: 'https://www.inf.elte.hu/en/',
    range: 'Sep 2026 – now',
    current: true,
    summary: 'The audio side of a study of dog vocalizations.',
    points: [
      'A pipeline that works through <strong>87+ hours</strong> of recordings and separates dog sounds from human speech.',
      'Each source located by triangulation across microphones, with echo cancellation to remove the room.',
      "Built with the lab's principal investigator, from the research questions down.",
    ],
  },
  {
    title: 'Teaching Assistant, Data Structures & Algorithms',
    org: 'ELTE Faculty of Informatics',
    url: 'https://www.inf.elte.hu/en/',
    range: 'Feb 2026 – now',
    current: true,
    summary: 'Chosen from the <strong>top 5%</strong> of more than 200 students.',
    points: [
      'Weekly sessions for <strong>40+ students</strong> on graph algorithms and dynamic programming.',
      '<strong>150+ submissions</strong> reviewed, for correctness and for the design of the algorithm.',
    ],
  },
  {
    title: 'Co-Organizer, GDG Budapest',
    org: 'Google Developer Groups',
    url: 'https://gdg.community.dev/gdg-budapest/',
    range: 'Dec 2024 – now',
    current: true,
    summary: 'Two years with the developer community, first at ELTE, now for the city.',
    ladder: [
      { role: 'Team Member', org: 'GDG on Campus ELTE' },
      { role: 'Technical & Marketing Lead', org: 'GDG on Campus ELTE' },
      { role: 'Co-Lead', org: 'GDG on Campus ELTE' },
      { role: 'Co-Organizer', org: 'GDG Budapest' },
    ],
    points: [
      'A <strong>40-person team</strong> through a new platform and content: <strong>25% more traffic</strong>, <strong>1M+ views</strong>.',
      '<strong>12+ technical events</strong> for <strong>950+ people</strong>, from speakers to live demos to the room itself.',
    ],
  },
];

export const about = {
  paragraphs: [
    'I came to Budapest from Kyrgyzstan on a Stipendium Hungaricum scholarship. I write Java and Spring Boot most days, with Python, C and TypeScript close behind.',
    'The work I care about most is the part nobody sees when it is right: the data model, who may change what, and what the system does when the input is hostile. My thesis is built around that idea. So is most of what I make for people I know.',
  ],
  facts: [
    { label: 'Studying', value: 'BSc Computer Science, ELTE, 2024 – 2027' },
    { label: 'Grades', value: 'GPA 4.3 of 5. Stipendium Hungaricum scholar' },
    { label: 'Languages', value: 'Java, Python, C, TypeScript, SQL' },
    { label: 'Tools', value: 'Spring Boot, PostgreSQL, React, Docker, AWS, Terraform, LLVM' },
  ] as Fact[],
};

// Pinned next to my photo, in my hand.
export const offScreen = ['chess, ~1600 FIDE', 'volleyball', 'long fantasy books', 'films, too many series'];

export const contact = {
  heading: 'Write to me',
  text: "I'm looking for backend and systems roles, internships or graduate positions, in Hungary, the EU or remote. The envelope below is already addressed and stamped.",
};
