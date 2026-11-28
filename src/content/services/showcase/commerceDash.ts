import type { Dashboard } from '../types'

export const commerceDash: Dashboard = {
  app: 'store.admin',
  title: 'Store performance',
  subtitle: 'Sales funnel, revenue and orders for a sample online store.',
  status: 'Checkout healthy',
  nav: [['Overview', 'chart'], ['Orders', 'cart'], ['Products', 'box'], ['Discounts', 'spark'], ['Customers', 'auth']],
  kpis: [
    { label: 'Revenue', values: ['$9.8k', '$41.3k', '$512k'], delta: ['+8.2%', '+12.5%', '+96%'], spark: [10, 12, 11, 14, 13, 16, 18, 17, 20, 23] },
    { label: 'Orders', values: ['214', '936', '11,480'], delta: ['+5.4%', '+10.1%', '+88%'], spark: [20, 22, 21, 24, 26, 25, 27, 29, 30, 33] },
    { label: 'Conversion', values: ['2.9%', '3.2%', '3.4%'], delta: ['+0.2pt', '+0.4pt', '+1.1pt'], spark: [24, 25, 25, 26, 27, 28, 28, 30, 31, 32] },
    { label: 'Avg. order', values: ['$46', '$44', '$45'], delta: ['+2.1%', '−0.8%', '+6.0%'], spark: [40, 42, 41, 43, 42, 44, 45, 44, 46, 45] },
  ],
  main: {
    label: 'Revenue',
    labels: [['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['W1', 'W2', 'W3', 'W4'], ['Q1', 'Q2', 'Q3', 'Q4']],
    series: [[1.1, 1.3, 1.2, 1.5, 1.7, 1.9, 1.1], [8.9, 10.2, 10.6, 11.6], [92, 118, 131, 171]],
  },
  panels: {
    kind: 'commerce',
    funnel: [['Visits', 100], ['Product view', 54], ['Add to cart', 12], ['Checkout', 5.1], ['Paid', 3.4]],
    products: [
      ['Classic Tee', '412 sold', '$9.9k', 'box'],
      ['Canvas Tote', '268 sold', '$6.4k', 'cart'],
      ['Gift Card', '190 sold', '$5.7k', 'card'],
      ['Cap — Black', '154 sold', '$3.7k', 'spark'],
    ],
    orders: [
      ['#1042', 'A. Rahman', '$86.00', 'Paid'],
      ['#1041', 'J. Miller', '$42.50', 'Shipped'],
      ['#1040', 'S. Khan', '$129.00', 'Shipped'],
      ['#1031', 'L. Brown', '$38.00', 'Refunded'],
    ],
  },
  activity: [
    ['10:04', 'Order #1042 paid with Apple Pay'],
    ['09:47', 'Discount SPRING10 used 18 times today'],
    ['09:30', 'Stock alert: Classic Tee (M) below 5'],
    ['08:58', 'Refund issued for order #1031'],
  ],
}
