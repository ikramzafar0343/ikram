import type { Showcase } from '../types'
import { hostingDash } from './hostingDash'

export const hostingShowcase: Showcase = {
  hero: { status: 'Service provisioned', meta: 'WHMCS · 38s', track: ['Order', 'Provision', 'Active'], statLabel: 'Server load', statValue: '0.42' },
  request: { title: 'WHMCS upgrade flow', meta: 'Hosting · Remote' },
  journey: [
    { title: ['Platform', 'audit'], icon: 'search', tag: 'Day 1', text: 'I review your WHMCS setup, products, servers and support tickets to see where time and money are being lost.' },
    { title: ['Plans &', 'pricing'], icon: 'chart', tag: 'Week 1', text: 'Plan pages and comparison tables that make the right package obvious, with billing cycles that match your products.' },
    { title: ['Order', 'flow'], icon: 'cart', tag: 'Week 1', text: 'A custom order and checkout flow connected to WHMCS, so customers pay and get their service without friction.' },
    { title: ['WHMCS', 'modules'], icon: 'plug', tag: 'Week 2', text: 'Provisioning and addon modules that create, suspend, upgrade and terminate services on your servers.' },
    { title: ['Server', 'automation'], icon: 'server', tag: 'Week 3', text: 'cPanel/WHM, CloudLinux and Windows tasks scripted end to end, from account setup to limits and backups.' },
    { title: ['Security', 'hardening'], icon: 'shield', tag: 'Week 3', text: 'Firewall rules, least-privilege API access and audit logs for every admin action that touches a server.' },
    { title: ['Staging', 'tests'], icon: 'code', tag: 'Pre-launch', text: 'Every module runs against a staging WHMCS and test servers before a single live customer is touched.' },
    { title: ['Go-live &', 'monitor'], icon: 'gauge', tag: 'Go-live', text: 'Gradual rollout with alerts on failed provisioning, usage spikes and renewals, plus a rollback plan.' },
  ],
  dashboard: hostingDash,
  story: {
    channel: '#hosting-ops',
    ask: 'Customers open a ticket every time they want to upgrade their plan. Can that be automatic?',
    reply: 'Yes. I will add a self-serve upgrade with prorated billing that resizes the account on the server. Staging by Friday.',
    question: 'What should the upgrade flow include?',
    options: [['Prorated billing in WHMCS', true], ['Instant resource resize', true], ['Plan downgrade', false]],
    tasks: [['WHMCS upgrade hook', 'tested'], ['Client area button', 'building'], ['Email notice', 'done']],
    prompt: 'whmcs module:test upgrade --staging',
  },
}
