export type NavLink = {
  label: string
  href: string
}

export type SocialLink = {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'x' | 'mail'
}

export type SkillAnimation = 'editor' | 'browser' | 'dataflow' | 'pipeline'

export type SkillItem = {
  name: string
  icon: string
}

export type SkillCategory = {
  title: string
  description: string
  animation: SkillAnimation
  items: SkillItem[]
}

export type Project = {
  id: string
  title: string
  year: string
  description: string
  tags: string[]
  image?: string
  liveHref?: string
  featured?: boolean
}

export const site = {
  name: 'Praise Adebayo',
  initials: 'PA',
  role: 'Backend & Infrastructure Engineer',
  url: 'https://www.praiseadebayo.tech',
  location: 'Nigeria · Remote',
  email: 'praiseoluwatobilobaadebayo@gmail.com',
  availability: 'Available for new opportunities',
  resumeUrl: '/Praise_Adebayo_Resume.pdf',
  tagline: 'I build and run production systems end to end.',
  description:
    'Backend & infrastructure engineer building production systems end to end: APIs, data models, background jobs, payments, auth, and the servers they run on. Currently at COMRAC Softwares and MyFitHub, and maintainer of Packform and Sentinel.',
}

export const nav: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Open source', href: '#open-source' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/PraiseKeyz', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/praise0x', icon: 'linkedin' },
  { label: 'Email', href: 'mailto:praiseoluwatobilobaadebayo@gmail.com', icon: 'mail' },
]

export const hero = {
  eyebrow: site.availability,
  headingLines: ['Building', 'complete', 'products.'],
  accentWord: 'complete',
  description:
    'I’m Praise, a backend & infrastructure engineer. I design the APIs, data models and background jobs, wire up payments and auth, run the servers, and ship the frontend when it’s needed. Currently building HR and fitness platforms used across Nigeria.',
}

export type BootLine =
  | { type: 'command'; prompt: string; text: string }
  | { type: 'output'; text: string }

export const bootWindowTitle = 'zsh — portfolio'

export const bootSequence: BootLine[] = [
  {
    type: 'command',
    prompt: 'praise@portfolio ~ %',
    text: 'git clone https://github.com/praisekeyz/portfoliov_v3.git',
  },
  { type: 'output', text: "Cloning into 'portfolio'... done." },
  {
    type: 'command',
    prompt: 'praise@portfolio ~ %',
    text: 'cd portfoliov_v3 && pnpm install',
  },
  { type: 'output', text: 'Packages installed in 1.4s' },
  {
    type: 'command',
    prompt: 'praise@portfolio portfolio %',
    text: 'pnpm dev',
  },
  { type: 'output', text: '✓ Ready — launching experience...' },
]

export const skills: SkillCategory[] = [
  {
    title: 'Languages',
    description:
      'TypeScript for almost everything I ship, from NestJS APIs to Electron apps, with SQL wherever the data lives.',
    animation: 'editor',
    items: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', icon: 'generic' },
    ],
  },
  {
    title: 'Frontend',
    description:
      'I build the interfaces my own APIs power — React and Next.js on top of Tailwind CSS, kept fast and unfussy.',
    animation: 'browser',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    title: 'Backend & Data',
    description:
      'Backend is where I live — Node.js and NestJS APIs on PostgreSQL and MongoDB, designing schemas and service boundaries for platforms handling real payments and real users.',
    animation: 'dataflow',
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express', icon: 'express' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    description:
      'Owning systems past the codebase: Docker deployments, nginx with SSL, hardened Linux servers, Redis job queues, and CI/CD pipelines on GitHub Actions.',
    animation: 'pipeline',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Nginx', icon: 'nginx' },
      { name: 'Git', icon: 'git' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'CI/CD', icon: 'generic' },
    ],
  },
]

export const projects: Project[] = [
  {
    id: 'boxxcentral',
    title: 'BoxxCentral',
    year: '2026 · Sole engineer',
    description:
      'The platform for a Nigerian entertainment complex: FilmBoxx cinema, GymBoxx, BowlBoxx and a lounge. Flutterwave ticketing, role-based admin, JWT auth with refresh-token rotation, a WhatsApp booking assistant and ZKTeco gym door access, all on a self-managed VPS with isolated production and staging Postgres and Redis.',
    tags: ['NestJS', 'Next.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'Flutterwave'],
    liveHref: 'https://boxxcentral.com',
    featured: true,
  },
  {
    id: 'gps360-academy',
    title: 'GPS360 Academy',
    year: '2025',
    description:
      'An e-learning platform with course management, progress tracking, interactive quizzes, and Stripe-powered course enrollment.',
    tags: ['Next.js', 'Node.js', 'Express', 'PostgreSQL', 'Stripe'],
    liveHref: 'https://gps360academy.com',
  },
  {
    id: 'layer3-cloud',
    title: 'Layer3 Cloud',
    year: '2025',
    description:
      'The full marketing website for a Nigerian cloud infrastructure company, designed and built for clean UI, performance, and responsive design.',
    tags: ['Next.js', 'Tailwind CSS'],
    liveHref: 'https://layer3.cloud',
  },
  {
    id: 'dailydrip',
    title: 'DailyDrip',
    year: 'In development',
    description:
      'A mobile-first personal finance app built around time-locked envelope budgeting — locked category budgets auto-disburse daily allowances through a scheduled job system, enforcing spending discipline. Leading full product design end to end, from UI/UX wireframes through backend architecture and frontend implementation.',
    tags: ['NestJS', 'Next.js', 'PostgreSQL', 'TypeScript'],
    liveHref: 'https://daily-drip-app.vercel.app',
  },
]

export type LogLine = {
  scope: string
  message: string
  level?: 'ok' | 'info' | 'warn'
}

export type ExperienceStat = {
  value: number
  suffix?: string
  prefix?: string
  label: string
}

export type ExperienceItem = {
  role: string
  company: string
  product: string
  period: string
  type: string
  summary: string
  highlights: string[]
  tags: string[]
  stats: ExperienceStat[]
  logs: LogLine[]
  href?: string
}

export const experience: ExperienceItem[] = [
  {
    role: 'Backend & Infrastructure Engineer',
    company: 'COMRAC Softwares',
    period: 'Jun 2026 – Present',
    type: 'Contract · Part-time',
    summary:
      'Battalion HRMS, an HR, attendance and leave platform. I own the backend and infrastructure, build core features end to end, and ship the frontend for them too.',
    highlights: [
      'Built the attendance engine: versioned schedules and policies, overtime and shift swaps, background workers and live updates over SSE.',
      'Wrote a standalone server for ZKTeco biometric devices, with a Redis command queue and automatic device user sync.',
      'Delivered the leave module across six milestones, from policies and approval chains to balances and requests.',
      'Hardened auth with a two-factor rework, server-checked sessions and per-module permissions; set up Docker deploys and CI.',
    ],
    tags: ['NestJS', 'Prisma', 'PostgreSQL', 'Redis', 'BullMQ', 'Next.js', 'Docker'],
    product: 'battalion-hrms',
    stats: [
      { value: 100, suffix: '+', label: 'merged PRs' },
      { value: 6, label: 'leave milestones shipped' },
      { value: 5, label: 'permission levels per module' },
    ],
    logs: [
      { scope: 'adms', message: 'punch received · device PF-X-01 · emp 0142', level: 'info' },
      { scope: 'policy', message: 'status=on_time · schedule v3 · shift A', level: 'ok' },
      { scope: 'sse', message: 'pushed attendance record → 3 clients', level: 'info' },
      { scope: 'leave', message: 'request #881 → approval chain step 2/3', level: 'info' },
      { scope: 'worker', message: 'weekly-absence scan · 0 flagged', level: 'ok' },
      { scope: 'auth', message: '2FA verified · session bound to device', level: 'ok' },
      { scope: 'queue', message: 'device cmd SYNC_USERS → PF-X-01 queued', level: 'info' },
      { scope: 'ci', message: 'lint ✓ test ✓ build ✓ → deploy staging', level: 'ok' },
      { scope: 'policy', message: 'overtime 1h40m → sent for review', level: 'warn' },
    ],
  },
  {
    role: 'Backend Engineer',
    company: 'MyFitHub',
    period: 'Aug 2025 – Present',
    type: 'Contract · Part-time',
    summary:
      'A fitness subscription platform connecting members to gyms, yoga, swimming, boxing and wellness studios across Nigeria.',
    highlights: [
      'Architected the backend from scratch for a platform serving ~100 active users and 15+ partner venues.',
      'Built Paystack subscriptions with webhooks, retries and abandoned-checkout reminders.',
      'Shipped multi-location booking, recurring schedules and a transactional email system.',
    ],
    tags: ['Node.js', 'TypeScript', 'PostgreSQL', 'Paystack'],
    href: 'https://myfithub.life',
    product: 'myfithub-backend',
    stats: [
      { value: 100, prefix: '~', label: 'active members' },
      { value: 15, suffix: '+', label: 'partner venues' },
      { value: 60, suffix: '+', label: 'merged PRs' },
    ],
    logs: [
      { scope: 'paystack', message: 'charge.success · ₦15,000 · plan monthly', level: 'ok' },
      { scope: 'booking', message: 'session confirmed · Lekki branch · 07:00', level: 'info' },
      { scope: 'email', message: 'reminder queued · 1h before session', level: 'info' },
      { scope: 'checkout', message: 'abandoned cart → nudge sent', level: 'warn' },
      { scope: 'schedule', message: 'weekly yoga renewed until paused', level: 'ok' },
      { scope: 'refund', message: 'window check in Africa/Lagos · eligible', level: 'ok' },
      { scope: 'digest', message: '4 PM studio digest · 12 bookings', level: 'info' },
    ],
  },
]

export type OpenSourceProject = {
  name: string
  tagline: string
  description: string
  stats: string
  tags: string[]
  repo: string
  repoSlug: string
  npm?: string
  npmPackage?: string
  visual: 'packform' | 'sentinel'
}

export const openSource: OpenSourceProject[] = [
  {
    name: 'Packform',
    tagline: 'Dieline → 3D model',
    description:
      'Turns packaging dielines (PDF / AI) into true-scale, textured 3D models (.glb). It classifies the package, infers fold lines from path topology, folds cartons along a panel graph and bakes a fold animation. Ships a CLI, a typed Node API and a React viewer.',
    stats: 'Published on npm',
    tags: ['TypeScript', 'pdf.js', 'glTF', 'Three.js'],
    repo: 'https://github.com/PraiseKeyz/Packform',
    repoSlug: 'PraiseKeyz/Packform',
    npm: 'https://www.npmjs.com/package/packform',
    npmPackage: 'packform',
    visual: 'packform',
  },
  {
    name: 'Sentinel',
    tagline: 'Server security, one window',
    description:
      'A desktop app that watches your Linux servers over SSH with nothing to install on them. It detects brute force, SYN and HTTP floods, ARP and host-key spoofing and signs of intrusion, scores each server, and bans attackers through fail2ban, fleet-wide if you want.',
    stats: 'Early release · MIT licensed',
    tags: ['Electron', 'TypeScript', 'SSH', 'fail2ban'],
    repo: 'https://github.com/PraiseKeyz/sentinel',
    repoSlug: 'PraiseKeyz/sentinel',
    visual: 'sentinel',
  },
]

export const about = {
  eyebrow: 'About',
  heading: ['Backend first,', 'whole product', 'in view.'],
  paragraphs: [
    'I’m a backend & infrastructure engineer. I design schemas and APIs, write the background jobs, integrate payments and identity checks, harden the servers, and build the screens on top when the product needs them.',
    'I work with COMRAC Softwares and MyFitHub, build open-source tools like Packform and Sentinel in my spare time, and study Industrial Chemistry at Obafemi Awolowo University.',
  ],
  facts: [
    { label: 'Based in', value: site.location },
    { label: 'Focus', value: 'Backend, infrastructure & security' },
    { label: 'Currently', value: 'Open to backend & platform roles' },
  ],
}

export const contact = {
  eyebrow: 'Contact',
  heading: ['Have a good idea?', 'Let’s talk.'],
  description: 'My inbox is always open — whether it’s a role, a project, or just a question.',
}
