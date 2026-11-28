import type { Showcase } from '../types'

export const commerceShowcase: Showcase = {
  hero: { status: 'Order #1042 paid', meta: 'Stripe · just now', track: ['Cart', 'Checkout', 'Paid'], statLabel: 'Checkout', statValue: '3 steps' },
  journey: [
    { title: ['Store', 'audit'], icon: 'search', tag: 'Day 1', text: 'We review your products, current store and analytics to find where shoppers drop off and what slows the site down.' },
    { title: ['Catalogue', 'setup'], icon: 'box', tag: 'Week 1', text: 'Products, variants, collections and filters are structured so shoppers find things fast and search engines understand them.' },
    { title: ['Storefront', 'design'], icon: 'layout', tag: 'Week 2', text: 'Home, collection and product pages designed for mobile first, with clear photos, prices and trust signals.' },
    { title: ['Cart &', 'checkout'], icon: 'cart', tag: 'Week 2', text: 'A short checkout with guest buying, saved addresses and clear shipping costs before the final step.' },
    { title: ['Payments', '& tax'], icon: 'card', tag: 'Week 3', text: 'Stripe or your local gateway, wallets, refunds and tax rules, tested end to end in sandbox before launch.' },
    { title: ['Admin', 'tools'], icon: 'chart', tag: 'Week 3', text: 'Orders, stock, discounts and reports in an admin your team can run without asking a developer.' },
    { title: ['SEO &', 'speed'], icon: 'gauge', tag: 'Pre-launch', text: 'Product schema, clean URLs, image optimisation and redirects from your old store so rankings carry over.' },
    { title: ['Launch', '& grow'], icon: 'rocket', tag: 'Go-live', text: 'Go-live with order alerts and analytics, then small monthly improvements based on what the data shows.' },
  ],
  dashboard: {
    app: 'store.admin',
    title: 'Store performance',
    subtitle: 'Orders, revenue and conversion for a sample online store.',
    status: 'Checkout healthy',
    nav: ['Overview', 'Orders', 'Products', 'Discounts', 'Customers'],
    kpis: [
      { label: 'Orders', values: ['214', '936', '11,480'] },
      { label: 'Revenue', values: ['$9.8k', '$41.3k', '$512k'] },
      { label: 'Conversion', values: ['2.9%', '3.2%', '3.4%'], bar: [29, 32, 34] },
      { label: 'Avg. order', values: ['$46', '$44', '$45'] },
      { label: 'Returning', values: ['31%', '34%', '38%'], bar: [31, 34, 38] },
      { label: 'Low stock', values: ['6', '14', '14'] },
    ],
    chartLabel: 'Revenue',
    series: [
      [8, 11, 9, 14, 13, 17, 21, 18, 16, 22, 25, 23],
      [30, 34, 31, 42, 45, 41, 52, 55, 49, 61, 66, 72],
      [140, 150, 180, 170, 220, 260, 240, 300, 340, 330, 390, 460],
    ],
    radar: { labels: ['Speed', 'Conversion', 'Retention', 'AOV', 'Reviews'], values: [0.9, 0.7, 0.66, 0.78, 0.85] },
    activity: [
      ['10:04', 'Order #1042 paid with Apple Pay'],
      ['09:47', 'Discount SPRING10 used 18 times today'],
      ['09:30', 'Stock alert: Classic Tee (M) below 5'],
      ['08:58', 'Refund issued for order #1031'],
    ],
  },
  story: {
    channel: '#store-launch',
    ask: 'Shoppers keep leaving at checkout. Can we make it shorter before the sale weekend?',
    reply: 'Yes. I will cut checkout to three steps, add wallets and show shipping costs on the cart. Test link tomorrow.',
    question: 'Which checkout changes should ship first?',
    options: [['Apple Pay and Google Pay', true], ['Shipping cost on cart', true], ['Gift wrapping option', false]],
    tasks: [['Wallet payments', 'tested'], ['One-page checkout', 'building'], ['Cart shipping estimate', 'done']],
    prompt: 'run checkout-tests --sandbox',
  },
}
