import type { Showcase } from '../types'

export const hostingShowcase: Showcase = {
  hero: { status: 'Service provisioned', meta: 'WHMCS · 38s', track: ['Order', 'Provision', 'Active'], statLabel: 'Server load', statValue: '0.42' },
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
  dashboard: {
    app: 'panel.host',
    title: 'Hosting operations',
    subtitle: 'Services, servers and renewals for a sample hosting brand.',
    status: 'All nodes online',
    nav: ['Overview', 'Services', 'Servers', 'Invoices', 'Tickets'],
    kpis: [
      { label: 'Active services', values: ['1,906', '1,948', '1,948'] },
      { label: 'New orders', values: ['38', '164', '2,310'] },
      { label: 'Auto-provisioned', values: ['100%', '99.4%', '98.9%'], bar: [100, 99, 98] },
      { label: 'Avg. server load', values: ['0.42', '0.47', '0.51'], bar: [42, 47, 51] },
      { label: 'Renewals due', values: ['57', '212', '212'] },
      { label: 'Open tickets', values: ['4', '19', '19'] },
    ],
    chartLabel: 'Orders',
    series: [
      [4, 6, 5, 7, 6, 9, 8, 7, 10, 9, 12, 11],
      [18, 22, 20, 27, 25, 31, 29, 34, 33, 38, 36, 41],
      [90, 110, 130, 125, 160, 180, 175, 210, 240, 235, 270, 300],
    ],
    radar: { labels: ['Uptime', 'Provisioning', 'Renewals', 'Support', 'Security'], values: [0.97, 0.95, 0.8, 0.76, 0.9] },
    activity: [
      ['11:20', 'Reseller account created on node de-02'],
      ['11:02', 'Plan upgrade: Starter → Pro (prorated)'],
      ['10:41', 'Backup completed on 3 nodes'],
      ['10:15', 'Suspended 2 overdue services'],
    ],
  },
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
