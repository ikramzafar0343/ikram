import type { Dashboard } from '../types'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const webDash: Dashboard = {
  app: 'acme.app',
  title: 'Workspace overview',
  subtitle: 'Revenue, retention and customers for a sample SaaS product.',
  status: 'All systems normal',
  nav: [['Overview', 'chart'], ['Customers', 'auth'], ['Billing', 'card'], ['Integrations', 'plug'], ['Settings', 'gauge']],
  kpis: [
    { label: 'MRR', values: ['$46.1k', '$46.1k', '$46.1k'], delta: ['+1.2%', '+6.4%', '+212%'], spark: [30, 32, 31, 35, 37, 36, 40, 42, 44, 46] },
    { label: 'Active users', values: ['1,284', '4,912', '18,340'], delta: ['+3.1%', '+9.8%', '+140%'], spark: [12, 14, 13, 16, 18, 17, 21, 22, 24, 27] },
    { label: 'Trial → paid', values: ['18.4%', '21.0%', '23.7%'], delta: ['+0.6pt', '+1.9pt', '+5.2pt'], spark: [16, 17, 17, 18, 19, 19, 20, 21, 22, 24] },
    { label: 'Churn', values: ['0.4%', '1.8%', '2.1%'], delta: ['−0.1pt', '−0.3pt', '−1.4pt'], spark: [30, 28, 29, 26, 25, 24, 23, 22, 22, 21] },
  ],
  main: {
    label: 'MRR by period',
    labels: [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['W1', 'W2', 'W3', 'W4'], months],
    series: [[44.9, 45.1, 45.3, 45.4, 45.8, 45.9, 46.1], [43.4, 44.2, 45.0, 46.1], [14.8, 17.2, 19.9, 22.1, 25.6, 28.0, 30.9, 33.2, 36.8, 39.9, 43.4, 46.1]],
  },
  panels: {
    kind: 'web',
    retention: [
      [100, 72, 64, 58, 55, 53],
      [100, 75, 66, 61, 57],
      [100, 78, 69, 63],
      [100, 80, 71],
      [100, 82],
      [100],
    ],
    customers: [
      ['Northwind Ltd', 'Team', '$480', 'Active'],
      ['Bluebird Health', 'Business', '$1,200', 'Active'],
      ['Kite & Co', 'Starter', '$49', 'Trial'],
      ['Oakline Studio', 'Team', '$480', 'Past due'],
    ],
  },
  activity: [
    ['09:41', 'New workspace created: Northwind'],
    ['09:12', 'Plan upgraded: Team → Business'],
    ['08:55', 'Release v2.4 deployed to production'],
    ['08:20', 'Weekly report emailed to 12 admins'],
  ],
}
