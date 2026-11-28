import type { Dashboard } from '../types'

export const hostingDash: Dashboard = {
  app: 'panel.host',
  title: 'Operations console',
  subtitle: 'Nodes, provisioning and services for a sample hosting brand.',
  status: 'All nodes online',
  nav: [['Overview', 'gauge'], ['Servers', 'server'], ['Services', 'box'], ['Invoices', 'card'], ['Security', 'shield']],
  kpis: [
    { label: 'Active services', values: ['1,948', '1,948', '1,948'], delta: ['+42', '+164', '+1,210'], spark: [18, 18, 18.5, 18.6, 18.9, 19, 19.2, 19.3, 19.4, 19.5] },
    { label: 'Auto-provisioned', values: ['100%', '99.4%', '98.9%'], delta: ['0 failed', '1 failed', '25 failed'], spark: [97, 98, 98, 99, 98, 99, 99, 100, 99, 100] },
    { label: 'Renewals due', values: ['57', '212', '212'], delta: ['$3.9k', '$14.6k', '$14.6k'], spark: [8, 9, 7, 10, 9, 11, 10, 12, 11, 12] },
    { label: 'Open tickets', values: ['4', '19', '19'], delta: ['−6', '−22', '−61'], spark: [30, 27, 26, 22, 20, 18, 15, 12, 9, 6] },
  ],
  main: {
    label: 'New orders',
    labels: [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['W1', 'W2', 'W3', 'W4'], ['Q1', 'Q2', 'Q3', 'Q4']],
    series: [[5, 7, 6, 8, 4, 3, 5], [34, 41, 39, 50], [480, 560, 610, 660]],
  },
  panels: {
    kind: 'hosting',
    nodes: [
      ['de-01', 42, 61, 48],
      ['de-02', 57, 70, 63],
      ['us-01', 31, 52, 40],
      ['sg-01', 66, 74, 58],
    ],
    plans: [['Shared', 1120], ['Reseller', 412], ['VPS', 318], ['Dedicated', 98]],
    queue: [
      ['Reseller Pro · alpha.store', 3],
      ['VPS 4GB · node us-01', 2],
      ['Shared Starter · kite.io', 1],
    ],
    logs: [
      '11:20:04 create_account ok  de-02  reseller',
      '11:19:51 dns_zone       ok  ns1   kite.io',
      '11:19:38 ssl_issue      ok  le    alpha.store',
      '11:19:12 backup         ok  sg-01 312 accts',
      '11:18:55 suspend        ok  de-01 inv #8812',
      '11:18:40 upgrade        ok  us-01 vps 2→4GB',
      '11:18:22 limits_apply   ok  de-02 cloudlinux',
      '11:18:03 create_account ok  us-01 shared',
    ],
  },
  activity: [
    ['11:20', 'Reseller account created on node de-02'],
    ['11:02', 'Plan upgrade: Starter → Pro (prorated)'],
    ['10:41', 'Backup completed on 3 nodes'],
    ['10:15', 'Suspended 2 overdue services'],
  ],
}
