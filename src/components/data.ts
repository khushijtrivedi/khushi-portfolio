// data.ts — single source of truth for ALL content

export const SITE_META = {
  name: 'Khushi Trivedi',
  role: 'Full Stack & AI Engineer',
  roleShort: 'full stack · ai engineer',
  location: 'Surat, Gujarat, India',
  email: 'khushi.trivedi.j@gmail.com',
  emailHref: 'mailto:khushi.trivedi.j@gmail.com',
  linkedin: 'linkedin.com/in/khushitrivedij',
  linkedinHref: 'https://linkedin.com/in/khushitrivedij',
  github: 'github.com/khushijtrivedi',
  githubHref: 'https://github.com/khushijtrivedi',
  tagline: 'I build AI features that actually ship.',
  bio: `Agents, LLM pipelines, and the full stack around them.\nReact · Next.js · TypeScript · Node.js · Mastra · AWS\nM.Sc. IT from DAIICT · Open to remote roles.`,
  openToWork: true,
  footerQuip: 'built with ☕ yarn & way too many tabs open',
} as const

export const HERO_PILLS: { label: string; color: 'gold' | 'cream' | 'rust' }[] = [
  { label: 'React · Next.js · TS', color: 'gold' },
  { label: 'Mastra · LangChain · LLMs', color: 'cream' },
  { label: 'Agents · Tool Calling', color: 'cream' },
  { label: 'Node.js · PostgreSQL', color: 'rust' },
  { label: 'AWS S3 · Lambda · SQS', color: 'gold' },
  { label: 'Stripe · BetterAuth', color: 'rust' },
]

export const HERO_CTA = {
  primary: 'View My Work ↓',
  secondary: 'Get In Touch',
  contactButton: '✦ Chat with My Assistant ✦',
  contactDesc: `I'm looking for a team that moves fast, trusts engineers to own their work end-to-end, and builds products that matter. If that's you, let's talk.`,
  openBadge: 'currently open to new roles',
  contactTagline: "Whether you have a role, a project, or just want to talk about crochet patterns — I'm easy to reach.",
} as const

export const SECTION_HEADERS = {
  work: { num: '01', title: 'The', em: 'Work', sub: 'Every career is a pour-over. Seed, grind, brew.' },
  projects: { num: '02', title: 'Side', em: 'Projects', sub: 'Things I built because I wanted them to exist.' },
  skills: { num: '03', title: 'The', em: 'Stack', sub: 'The tools I reach for. Earned through shipping, not just learning.' },
  education: { num: '04', title: 'The', em: 'Foundation', sub: 'Where curiosity met structure.' },
  life: { num: '05', title: 'Beyond the', em: 'Code', sub: "What I do when I'm not at a keyboard shapes how I think when I am." },
  contact: { num: '06', title: 'Find', em: 'Me', sub: '' },
  cta: {
    title: "Ask Me Anything",
    sub: `Curious about my experience, stack, or what I'm looking for? Chat with my AI assistant — it knows everything about my work.`,
  },
} as const

export const JOBS = [
  {
    period: 'May 2024 – Aug 2024',
    role: 'Frontend Web Developer Intern',
    company: 'Speech Lab (NLTM), DA-IICT · Gandhinagar',
    stage: 'Green Cherry',
    stageSub: 'Raw potential. The origin.',
    color: '#5a8a4a',
    icon: '🫒',
    bullets: [
      'Integrated 2 speech recognition APIs and ML frameworks for speech disorder diagnostics',
      'Built web modules with JavaScript, Bootstrap, and REST APIs across 3 research pipelines',
    ],
  },
  {
    period: 'Jan 2025 – Jun 2025',
    role: 'JavaScript Engineer Intern',
    company: 'NewVariable Inc. · Remote',
    stage: 'Grinding the Beans',
    stageSub: 'Getting serious. The craft begins.',
    color: '#8b5e3c',
    icon: '⚙️',
    bullets: [
      'Contributed to a SaaS platform serving 8,000+ active users — 12 production features shipped',
      'Designed and implemented a Stripe-powered subscription model, enabling the product to go paid',
      'Built an AI-powered task suggestion feature using LLM integration',
      'Optimized high-volume task list rendering, dramatically improving app speed',
    ],
  },
  {
    period: 'Jun 2025 – Present',
    role: 'Full Stack Software Engineer',
    company: 'NewVariable Inc. · Remote',
    stage: 'Slow Drip — The Real Brew',
    stageSub: 'Full extraction. Career in flow.',
    color: '#c8813a',
    icon: '☕',
    bullets: [
           'Built the AI chatbot of a finance SaaS with Mastra: tools to create accounts, transactions, budgets and goals, and to sync connected bank accounts',
      'Built 6 AI workflows: bank statement parsing, transaction categorization, budget generation, receipt processing, receipt–transaction matching with a confidence score, and financial insight narratives',
      'Built 4 AI "explain" cards: net worth, transactions, income vs expense trends, and assets vs liabilities',
      'Built "plays": save any AI reply as a reusable action and replay it later through a validated action registry, with no extra LLM calls',     'Built 3 major modules from scratch: recurring transactions, goal tracking, and a rule-based automation engine',
      'Shipped a cross-platform mobile app using Capacitor, extending the SaaS to mobile users',
      'Migrated auth to BetterAuth — passkey login, 2FA, multi-session support across user tiers',
      'Integrated AWS S3, SQS, and Lambda for document storage and async processing',
    ],
  },
]

export const SIDE_PROJECTS: {
  name: string
  oneLiner: string
  status: string
  why: string
  points: string[]
  next: string[]
  tags: string[]
  links: { label: string; href: string }[]
  icon: string
}[] = [
  {
    name: 'Smriti',
    icon: '🧶',
    status: 'Live',
    oneLiner: 'Paste a crochet pattern, see it in 3D.',
    why: 'Written crochet patterns are hard to picture until you have already made the thing. Smriti turns pattern text into a 3D model you can rotate and build round by round.',
    points: [
      'Custom pattern parser (Peggy grammar) that checks stitch counts for every round, including foundation and turning chains',
      'Three.js viewer that places stitches by real stitch heights (sc, hdc, dc), flat or in the round',
      'Multi-part patterns assemble into one model, e.g. a flower from its centre, 5 petals and 2 leaves',
      'Step-by-step mode, paste or upload a pattern, dark and light themes',
    ],
    next: [
      'AI pattern import: an LLM converts messy pattern text, the parser validates it and asks for a retry if wrong, with caching, cheap-model-first routing and a small eval set to measure accuracy',
      'Pattern checker that highlights the exact round with the wrong stitch count in 3D',
      'Save and share patterns by link, with a Node + PostgreSQL backend',
      'Deployed on AWS (App Runner, RDS, S3 + CloudFront) with Docker, GitHub Actions and CloudWatch',
    ],
    tags: ['React', 'TypeScript', 'Three.js', 'react-three-fiber', 'Peggy', 'Vite'],
    links: [
      { label: 'Live', href: 'https://smriti-by-you.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/khushijtrivedi/smriti' },
    ],
  },
  {
    name: 'Jabeda',
    icon: '📬',
    status: 'Chrome extension',
    oneLiner: 'A job tracker that fills itself in.',
    why: 'Job trackers already exist, but the useful parts (automatic tracking, email updates) are usually paid. Jabeda does it for free, with the data in your own Google Sheet.',
    points: [
      'Reads Gmail and detects applied, interview and rejected emails, including cold emails you sent',
      'Re-checks older emails when detection rules improve, and retries unclear ones for 14 days',
      'Auto-saves applications from job sites like YC Work at a Startup',
      'Writes everything to your own styled Google Sheet with status dropdowns, colours and a remote / hybrid / on-site column',
    ],
    next: [
      'Dashboard tab in the Sheet: response rate, interview rate, funnel and response rate by source, as charts and plain-text insights',
      'WhatsApp alerts for interview emails and a weekly summary',
      'Event-driven sync on AWS (Gmail push → API Gateway → SQS → Lambda), so it works with the laptop closed',
      'Event history in DynamoDB, exported to S3 as Parquet and queried with Athena, all deployed with Terraform',
    ],
    tags: ['TypeScript', 'WXT', 'Chrome MV3', 'Gmail API', 'Sheets API', 'OAuth'],
    links: [
      { label: 'GitHub', href: 'https://github.com/khushijtrivedi/jabeda' },
    ],
  },
]
export const EDUCATION = [
  {
    degree: 'Master of Computer Science',
    field: 'Information Technology',
    highlight: 'M.Sc. IT',
    school: 'DAIICT, Gandhinagar',
    period: 'Aug 2023 – May 2025',
    icon: '🎓',
  },
  {
    degree: 'Bachelor of Computer Science',
    field: 'Information Technology',
    highlight: 'B.Sc. IT',
    school: 'VNSGU, Surat',
    period: 'Aug 2020 – May 2023',
    icon: '📚',
  },
]

export const SKILL_GROUPS = [
  { category: 'Frontend', icon: '🖼️', skills: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Three.js', 'HTML5', 'CSS3'] },
  { category: 'Backend', icon: '⚙️', skills: ['Node.js', 'REST APIs', 'Microservices', 'Flask', 'Python'] },
  { category: 'AI & LLM', icon: '🤖', skills: ['Mastra', 'LangChain', 'Tool Calling', 'Agentic Workflows', 'Prompt Engineering', 'Gemini API'] },
  { category: 'Database', icon: '🗄️', skills: ['PostgreSQL', 'Prisma', 'MySQL', 'SQL'] },
  { category: 'Cloud & DevOps', icon: '☁️', skills: ['AWS S3', 'AWS Lambda', 'AWS SQS', 'Serverless', 'Docker', 'Vercel'] },
  { category: 'Auth & Payments', icon: '🔐', skills: ['BetterAuth', 'Passkey', '2FA', 'Stripe API'] },
  { category: 'Tools', icon: '🛠️', skills: ['Git', 'GitHub', 'Chrome Extensions (MV3)', 'Google APIs'] },
]

export const HOBBIES = [
  {
    icon: '🧶', name: 'Crochet & Knitting', color: '#c8813a',
    desc: "I find debugging a pattern and debugging code surprisingly similar — both need patience, a systematic eye, and the willingness to unravel and start over. Every project is its own finite state machine.",
  },
  {
    icon: '📖', name: 'Reading', color: '#6b3a1f',
    desc: "Mostly sci-fi and philosophy. Reading across disciplines helps me connect dots I'd otherwise miss — which shows up in how I approach system design and problem-solving.",
  },
  {
    icon: '✏️', name: 'Sketching', color: '#4a7c59',
    desc: "I think visually. I'll sketch out a UI on paper before I open Figma, and wireframe on a napkin before writing a line of code. It keeps me from over-engineering before I've understood the shape of the problem.",
  },
  {
    icon: '🌊', name: 'Swimming', color: '#3a6b8a',
    desc: "Long-form focus in a world of constant notifications. The same patience it takes to hold a rhythm for 2km is what gets me through a 3AM production incident without panicking.",
  },
]

export const CONTACT = [
  { label: 'Email', val: 'khushi.trivedi.j@gmail.com', href: 'mailto:khushi.trivedi.j@gmail.com' },
  { label: 'LinkedIn', val: 'linkedin.com/in/khushitrivedij', href: 'https://linkedin.com/in/khushitrivedij' },
  { label: 'GitHub', val: 'github.com/khushijtrivedi', href: 'https://github.com/khushijtrivedi' },
  { label: 'Location', val: 'Surat, Gujarat, India', href: '#' },
]