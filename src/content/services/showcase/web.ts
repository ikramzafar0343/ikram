import type { Showcase } from '../types'

export const webShowcase: Showcase = {
  hero: { status: 'Preview deployed', meta: 'main · 2 min ago', track: ['Scope', 'Build', 'Launch'], statLabel: 'Core Web Vitals', statValue: 'Passing' },
  journey: [
    { title: ['Discovery', 'call'], icon: 'chat', tag: 'Day 1', text: 'We talk through goals, users and what must exist on day one, and agree on a first release that fits on one page.' },
    { title: ['User', 'flows'], icon: 'layout', tag: 'Week 1', text: 'Every role and key journey is mapped, so screens are designed around real tasks instead of guesses.' },
    { title: ['Data', 'model'], icon: 'box', tag: 'Week 1', text: 'Tables, relations and permissions are planned before code, which keeps the app fast and safe as it grows.' },
    { title: ['UI', 'design'], icon: 'spark', tag: 'Week 2', text: 'Clickable screens for the main flows. You review them on a link and comment before heavy development starts.' },
    { title: ['API &', 'backend'], icon: 'api', tag: 'Weekly', text: 'Typed endpoints, auth, background jobs and integrations, delivered in small releases on a preview link.' },
    { title: ['Testing', '& speed'], icon: 'gauge', tag: 'Ongoing', text: 'Automated checks, accessibility and performance budgets run on every release, not just at the end.' },
    { title: ['Launch', 'day'], icon: 'rocket', tag: 'Go-live', text: 'Production deploy with monitoring and error alerts switched on, and a rollback ready if anything looks off.' },
    { title: ['Handover', '& care'], icon: 'code', tag: 'After', text: 'Documentation, a recorded walkthrough and optional monthly care for updates, fixes and new features.' },
  ],
  dashboard: {
    app: 'acme.app',
    title: 'Workspace overview',
    subtitle: 'Accounts, revenue and health for a sample SaaS product.',
    status: 'All systems normal',
    nav: ['Overview', 'Customers', 'Billing', 'Reports', 'Settings'],
    kpis: [
      { label: 'Active users', values: ['1,284', '4,912', '18,340'] },
      { label: 'MRR', values: ['$3.1k', '$12.6k', '$48.2k'] },
      { label: 'Trial → paid', values: ['18%', '21%', '24%'], bar: [18, 21, 24] },
      { label: 'Uptime', values: ['100%', '99.98%', '99.96%'], bar: [100, 99, 98] },
      { label: 'p95 response', values: ['182 ms', '196 ms', '204 ms'] },
      { label: 'Open issues', values: ['3', '11', '42'] },
    ],
    chartLabel: 'Signups',
    series: [
      [12, 18, 15, 22, 26, 24, 31, 29, 35, 38, 36, 44],
      [40, 52, 48, 61, 58, 70, 74, 69, 83, 88, 92, 101],
      [120, 160, 150, 210, 260, 250, 320, 360, 410, 470, 520, 610],
    ],
    radar: { labels: ['Speed', 'Uptime', 'Retention', 'Activation', 'Support'], values: [0.92, 0.98, 0.74, 0.68, 0.81] },
    activity: [
      ['09:41', 'New workspace created: Northwind'],
      ['09:12', 'Plan upgraded to Team'],
      ['08:55', 'Release v2.4 deployed to production'],
      ['08:20', 'Weekly report emailed to 12 admins'],
    ],
  },
  story: {
    channel: '#client-portal',
    ask: 'Can our clients download their invoices from the dashboard instead of emailing support?',
    reply: 'Yes. I will add an invoices tab with PDF downloads and a monthly statement. Preview by Thursday.',
    question: 'What should the invoices tab include?',
    options: [['PDF download per invoice', true], ['Monthly statement', true], ['Card update form', false]],
    tasks: [['Invoices API', 'tested'], ['Dashboard tab', 'building'], ['PDF renderer', 'done']],
    prompt: 'deploy preview --branch invoices',
  },
}
