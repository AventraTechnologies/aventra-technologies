/**
 * Site content & company details.
 * Everything marked TODO is a placeholder — replace with real company details.
 */

export const COMPANY = {
  name: 'Aventra Technologies',
  short: 'Aventra',
  tagline: 'Technology engineered with precision. Digital experiences designed for impact.',
  // TODO: replace placeholders with real contact details
  email: 'hello@yourdomain.com',
  phone: '+00 (000) 000-0000',
  location: 'Your City, Country',
  hours: 'Mon – Fri · 09:00 – 18:00',
  /**
   * Optional form endpoint (e.g. Formspree, Basin, your own API).
   * When empty, the contact form opens the visitor's email client with the inquiry pre-filled.
   */
  formEndpoint: '',
}

// TODO: replace with the company's real profile URLs
export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'X / Twitter', href: 'https://x.com/' },
  { label: 'Dribbble', href: 'https://dribbble.com/' },
]

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export type ServiceIcon = 'software' | 'web' | 'mobile' | 'ai' | 'cloud' | 'design'

export const SERVICES: { title: string; description: string; icon: ServiceIcon; tags: string[] }[] = [
  {
    title: 'Custom Software Development',
    description:
      'Scalable, secure, and tailored software solutions designed around business requirements.',
    icon: 'software',
    tags: ['Architecture', 'APIs', 'Integrations'],
  },
  {
    title: 'Web Development',
    description:
      'High-performance websites and web applications with exceptional user experiences.',
    icon: 'web',
    tags: ['Next.js', 'SPA / SSR', 'Performance'],
  },
  {
    title: 'Mobile App Development',
    description: 'Modern mobile applications designed for usability, performance, and growth.',
    icon: 'mobile',
    tags: ['iOS', 'Android', 'Cross-platform'],
  },
  {
    title: 'AI & Machine Learning',
    description:
      'Intelligent automation, predictive analytics, and AI-powered business solutions.',
    icon: 'ai',
    tags: ['LLMs', 'Prediction', 'Automation'],
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Cloud infrastructure, deployment automation, scalability, and operational efficiency.',
    icon: 'cloud',
    tags: ['AWS', 'CI/CD', 'Kubernetes'],
  },
  {
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive, and conversion-focused digital experiences.',
    icon: 'design',
    tags: ['Research', 'Product design', 'Design systems'],
  },
]

export type ProjectMock = 'finova' | 'nexus' | 'lumina' | 'elevate'

export const PROJECTS: {
  id: ProjectMock
  title: string
  category: string
  year: string
  description: string
  stack: string[]
}[] = [
  {
    id: 'finova',
    title: 'Finova',
    category: 'Fintech Platform',
    year: 'Concept',
    description:
      'A wealth & payments platform concept pairing real-time portfolio insight with a calm, trustworthy interface for everyday money decisions.',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'nexus',
    title: 'Nexus',
    category: 'Enterprise SaaS Dashboard',
    year: 'Concept',
    description:
      'An operations command center concept that unifies teams, workflows and system health into a single, information-dense yet readable workspace.',
    stack: ['Next.js', 'GraphQL', 'Kubernetes', 'AWS'],
  },
  {
    id: 'lumina',
    title: 'Lumina',
    category: 'AI-Powered Analytics',
    year: 'Concept',
    description:
      'A predictive analytics concept that turns raw data streams into plain-language forecasts, anomaly alerts and decisions teams can act on.',
    stack: ['Python', 'PyTorch', 'FastAPI', 'React'],
  },
  {
    id: 'elevate',
    title: 'Elevate',
    category: 'E-commerce Experience',
    year: 'Concept',
    description:
      'A premium commerce concept built mobile-first — editorial product storytelling, frictionless checkout and a headless architecture.',
    stack: ['Next.js', 'Headless CMS', 'Stripe', 'Vercel'],
  },
]

export const STRENGTHS = [
  {
    title: 'Engineering Excellence',
    description:
      'Clean architecture, rigorous code review and automated testing — software built to be relied upon, not just shipped.',
  },
  {
    title: 'Scalable Architecture',
    description:
      'Systems designed for tomorrow’s load: modular services, sound data models and infrastructure that grows with you.',
  },
  {
    title: 'Client-Centric Approach',
    description:
      'Your goals shape every decision. We work as an extension of your team, measuring success by your outcomes.',
  },
  {
    title: 'Modern Technology',
    description:
      'A carefully chosen, proven modern stack — adopted for its fit to your problem, never for novelty alone.',
  },
  {
    title: 'Transparent Communication',
    description:
      'Clear roadmaps, regular demos and honest updates. You always know what is being built, and why.',
  },
  {
    title: 'Long-Term Partnership',
    description:
      'Launch is a beginning. We stay on to support, optimize and evolve your product as your business grows.',
  },
]

export const TECH: { symbol: string; name: string; group: string }[] = [
  { symbol: 'Js', name: 'JavaScript', group: 'Language' },
  { symbol: 'Ts', name: 'TypeScript', group: 'Language' },
  { symbol: 'Re', name: 'React', group: 'Interface' },
  { symbol: 'Nx', name: 'Next.js', group: 'Framework' },
  { symbol: 'No', name: 'Node.js', group: 'Runtime' },
  { symbol: 'Py', name: 'Python', group: 'Language' },
  { symbol: 'Pg', name: 'PostgreSQL', group: 'Database' },
  { symbol: 'Mg', name: 'MongoDB', group: 'Database' },
  { symbol: 'Aw', name: 'AWS', group: 'Cloud' },
  { symbol: 'Dk', name: 'Docker', group: 'Containers' },
  { symbol: 'K8', name: 'Kubernetes', group: 'Orchestration' },
  { symbol: 'Ai', name: 'AI & Machine Learning', group: 'Intelligence' },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    description: 'Understand business objectives, requirements, and opportunities.',
  },
  {
    step: '02',
    title: 'Strategy & Design',
    description: 'Develop the architecture, strategy, and user experience.',
  },
  {
    step: '03',
    title: 'Engineering',
    description: 'Build, test, and refine the solution with precision.',
  },
  {
    step: '04',
    title: 'Launch & Growth',
    description: 'Deploy, optimize, and continuously improve.',
  },
]

export const PROJECT_TYPES = [
  'Custom Software',
  'Web Application',
  'Mobile App',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'UI/UX Design',
  'Something else',
]
