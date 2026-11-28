export type Role = {
  company: string
  role: string
  period: string
  current?: boolean
  points: readonly string[]
}

export const roles: readonly Role[] = [
  {
    company: 'MdmHost',
    role: 'Full Stack Developer',
    period: 'Aug 2026 — Now',
    current: true,
    points: [
      'Build and run the hosting platform: site, trial pages and WHMCS order flows.',
      'Custom WHMCS modules and server tools for cPanel/WHM, CloudLinux and Windows.',
      'Performance, SEO and a smoother client area.',
    ],
  },
  {
    company: 'GreenTech Agency',
    role: 'Director',
    period: 'Mar 2026 — Now',
    current: true,
    points: ['Lead the agency and its team.', 'Own delivery for US clients: websites, software and apps.'],
  },
  {
    company: 'JZ Enterprises',
    role: 'Full Stack Engineer',
    period: 'Jun 2025 — Feb 2026',
    points: ['Websites, platforms and apps for client work, front to back.'],
  },
  { company: 'Ibex', role: 'IT Expert', period: 'Dec 2024 — May 2025', points: ['Internal tools, APIs and system support.'] },
  { company: 'Softech Digital', role: 'Full Stack Intern', period: 'Sep — Nov 2024', points: ['Django and React features.'] },
  { company: 'EnFera', role: 'Frontend Intern', period: 'Apr — Jun 2024', points: ['React features.'] },
]

export const services = [
  {
    key: 'web',
    title: 'Web apps & SaaS',
    text: 'Dashboards, portals and products that stay fast as they grow.',
  },
  {
    key: 'commerce',
    title: 'E-commerce',
    text: 'Storefronts, checkout and payments that convert.',
  },
  {
    key: 'hosting',
    title: 'Hosting & infrastructure',
    text: 'WHMCS, cPanel and server automation, built and run.',
  },
  {
    key: 'ai',
    title: 'AI features',
    text: 'Search, recommendations and assistants inside real products.',
  },
] as const

export type ServiceKey = (typeof services)[number]['key']

export const steps = [
  { title: 'Discover', text: 'Goals, users and scope — on one page.' },
  { title: 'Design', text: 'Flows and screens you can click.' },
  { title: 'Build', text: 'Typed, tested, measured code.' },
  { title: 'Ship', text: 'Deployed, monitored, handed over.' },
] as const

export const stack = ['react', 'nextdotjs', 'typescript', 'nodedotjs', 'python', 'django', 'fastapi', 'flutter', 'swift', 'postgresql', 'mongodb', 'tailwindcss', 'stripe', 'docker', 'php', 'cpanel', 'linux', 'nginx', 'vercel', 'shopify'] as const
