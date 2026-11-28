import type { Showcase } from '../types'
import { webDash } from './webDash'

export const webShowcase: Showcase = {
  hero: { status: 'Preview deployed', meta: 'main · 2 min ago', track: ['Scope', 'Build', 'Launch'], statLabel: 'Core Web Vitals', statValue: 'Passing' },
  request: { title: 'Client portal & dashboard', meta: 'Web app · Remote' },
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
  dashboard: webDash,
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
