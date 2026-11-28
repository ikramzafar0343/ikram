import type { ServicePage } from './types'

export const webService: ServicePage = {
  key: 'web',
  slug: 'web-app-development',
  name: 'Web apps & SaaS',
  h1: 'Web app & SaaS development',
  title: 'Web App & SaaS Development | Ikram Zafar, Full Stack Developer',
  description:
    'Custom web apps, SaaS dashboards and client portals built end to end with Next.js, Node.js and PostgreSQL — designed, deployed and maintained by Ikram Zafar.',
  answer:
    'I design and build custom web applications and SaaS products end to end: the interface, the API, the database and the deployment. Typical projects are dashboards, client portals and booking or ordering systems, built with Next.js, TypeScript, Node.js and PostgreSQL, and handed over with documentation and monitoring.',
  facts: [
    ['Best for', 'Startups and businesses that need a product, portal or internal tool built properly'],
    ['You get', 'Production web app, admin area, API, database and deployment'],
    ['Core stack', 'Next.js, React, TypeScript, Node.js, PostgreSQL'],
    ['Working style', 'Remote from Lahore, Pakistan, with clients in the US, UK and UAE'],
  ],
  deliverables: [
    { icon: 'layout', title: 'Product UI', text: 'Responsive, accessible screens built from your flows, not a template.' },
    { icon: 'api', title: 'APIs & integrations', text: 'Typed REST endpoints, webhooks and third-party services wired in.' },
    { icon: 'auth', title: 'Accounts & roles', text: 'Sign-in, permissions and multi-user workspaces where you need them.' },
    { icon: 'chart', title: 'Dashboards', text: 'Reporting views and admin tools your team actually uses.' },
    { icon: 'gauge', title: 'Performance budgets', text: 'Fast first load and measured Core Web Vitals before launch.' },
    { icon: 'rocket', title: 'Deploy & handover', text: 'CI, hosting, monitoring and a clear README for whoever comes next.' },
  ],
  steps: [
    { title: 'Scope', text: 'We agree goals, users and a first release on one page.' },
    { title: 'Design', text: 'Clickable flows and key screens before heavy code.' },
    { title: 'Build', text: 'Weekly working releases you can try on a preview link.' },
    { title: 'Launch', text: 'Production deploy, monitoring and a handover session.' },
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind', 'Vercel'],
  related: ['avio', 'genesisfx', 'greentech', 'orbix'],
  faqs: [
    {
      q: 'What kind of web apps do you build?',
      a: 'Custom dashboards, SaaS products, client portals, booking and ordering systems, and internal tools. Each one is built for the specific workflow it supports, with its own admin area and API, rather than adapted from a template.',
    },
    {
      q: 'Which technologies do you use for web apps?',
      a: 'Mostly Next.js and React with TypeScript on the front end, Node.js (Express or Fastify) or Django on the back end, and PostgreSQL for data. The choice follows the project: existing systems and your team’s skills matter more than fashion.',
    },
    {
      q: 'Can you take over or improve an existing web app?',
      a: 'Yes. I start with an audit of the code, performance and security, share what I find in plain language, and then fix the highest-impact problems first. Many projects begin this way before any new features are built.',
    },
    {
      q: 'Do you work with clients outside Pakistan?',
      a: 'Yes. I work remotely from Lahore and most of my clients are in the United States, the United Kingdom and the UAE. We agree on overlap hours, a weekly update rhythm and one shared place for feedback.',
    },
    {
      q: 'How much does a custom web app cost?',
      a: 'It depends on scope: the number of user roles, integrations and screens. I quote a fixed price for a clearly defined first release after a short scoping call, so you know the cost before any paid work starts.',
    },
  ],
  serviceType: 'Web application development',
}
