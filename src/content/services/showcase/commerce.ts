import type { Showcase } from '../types'
import { commerceDash } from './commerceDash'

export const commerceShowcase: Showcase = {
  hero: { status: 'Order #1042 paid', meta: 'Stripe · just now', track: ['Cart', 'Checkout', 'Paid'], statLabel: 'Checkout', statValue: '3 steps' },
  request: { title: 'Faster checkout for a store', meta: 'E-commerce · Remote' },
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
  dashboard: commerceDash,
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
