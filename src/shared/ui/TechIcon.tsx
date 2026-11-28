import type { ReactNode } from 'react'
import { BrandMark } from './BrandMark'
import type { BrandName } from './brandIcons'

// Real brand marks where a public logo exists (Simple Icons, CC0); neutral line icons otherwise.
export const techBrands: Record<string, BrandName> = {
  'Next.js': 'nextdotjs',
  React: 'react',
  'Node.js': 'nodedotjs',
  PostgreSQL: 'postgresql',
  MongoDB: 'mongodb',
  Tailwind: 'tailwindcss',
  cPanel: 'cpanel',
  Fastify: 'fastify',
  'Three.js': 'threedotjs',
  GSAP: 'greensock',
  Motion: 'framer',
  Vercel: 'vercel',
  'Web design': 'figma',
  'Product design': 'figma',
  TypeScript: 'typescript',
  Python: 'python',
  Stripe: 'stripe',
  Shopify: 'shopify',
  Linux: 'linux',
  PHP: 'php',
  Docker: 'docker',
  WordPress: 'wordpress',
}

const line = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden focusable={false}>
    {d}
  </svg>
)

const generic: Record<string, ReactNode> = {
  WHMCS: line(<><rect x="4" y="4" width="16" height="7" rx="2" /><rect x="4" y="13" width="16" height="7" rx="2" /><path d="M8 7.5h.01M8 16.5h.01" /></>),
  CMS: line(<><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 9h16M9 9v11" /></>),
  i18n: line(<><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16" /></>),
  Branding: line(<><path d="M12 3l2.6 5.6L20 9.5l-4 4 1 5.5-5-2.7-5 2.7 1-5.5-4-4 5.4-.9z" /></>),
  CloudLinux: line(<><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18z" /><path d="M10 13.5l2-2 2 2" /></>),
  'LLM APIs': line(<><path d="M12 3c.8 4.8 3.2 7.2 8 8-4.8.8-7.2 3.2-8 8-.8-4.8-3.2-7.2-8-8 4.8-.8 7.2-3.2 8-8z" /></>),
  'Vector search': line(<><circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5 5M8 12l2-3 3 2" /></>),
  SaaS: line(<><path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.5 4.25 4.25 0 0 0 7 18z" /></>),
}

/** Logo + label chip used for a project's stack. */
export function TechIcon({ name }: { name: string }) {
  const brand = techBrands[name]
  if (brand) return <BrandMark name={brand} size={13} />
  return generic[name] ?? line(<circle cx="12" cy="12" r="3" />)
}
