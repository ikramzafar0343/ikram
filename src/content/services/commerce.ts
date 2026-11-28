import type { ServicePage } from './types'

export const commerceService: ServicePage = {
  key: 'commerce',
  slug: 'ecommerce-development',
  name: 'E-commerce',
  h1: 'E-commerce website development',
  title: 'E-commerce Website Development | Ikram Zafar',
  description:
    'Fast, conversion-focused online stores: custom storefronts, checkout, payments and admin built with Next.js, Node.js and Stripe, or on Shopify when it fits.',
  answer:
    'I build online stores that load fast and are easy to buy from: custom storefronts, product catalogues, cart and checkout, payments and the admin to run it all. I work with Next.js and Node.js for fully custom stores, and with Shopify when a hosted platform is the better fit for the business.',
  facts: [
    ['Best for', 'Brands launching or rebuilding a store that needs to feel premium and convert'],
    ['You get', 'Storefront, product pages, cart, checkout, payments and an admin'],
    ['Core stack', 'Next.js, Node.js, Stripe, MongoDB or PostgreSQL, Shopify'],
    ['Working style', 'Remote from Lahore, Pakistan, with clients in the US, UK and UAE'],
  ],
  deliverables: [
    { icon: 'layout', title: 'Storefront', text: 'Brand-led home, collection and product pages that work on any phone.' },
    { icon: 'cart', title: 'Cart & checkout', text: 'Short, clear checkout with guest buying and saved carts.' },
    { icon: 'card', title: 'Payments', text: 'Stripe or local gateways, with receipts and refunds handled properly.' },
    { icon: 'box', title: 'Orders & stock', text: 'Admin for products, variants, inventory and order status.' },
    { icon: 'search', title: 'Search-ready pages', text: 'Structured data, clean URLs and fast pages for organic traffic.' },
    { icon: 'gauge', title: 'Speed', text: 'Optimised images and lean code so product pages load quickly.' },
  ],
  steps: [
    { title: 'Plan', text: 'Catalogue, payments, shipping and the platform choice.' },
    { title: 'Design', text: 'Home, collection, product and checkout screens first.' },
    { title: 'Build', text: 'Storefront, admin and payment flows on a preview link.' },
    { title: 'Launch', text: 'Test orders, analytics, redirects and go-live.' },
  ],
  stack: ['Next.js', 'React', 'Node.js', 'Stripe', 'MongoDB', 'Shopify', 'Tailwind'],
  related: ['zermae', 'crav', 'wizecleaner'],
  faqs: [
    {
      q: 'Should my store be custom-built or on Shopify?',
      a: 'Shopify is usually the right choice for a standard catalogue and a small team that wants to manage everything itself. A custom Next.js store makes sense when you need unusual product logic, a distinctive brand experience or deep integration with your own systems.',
    },
    {
      q: 'Which payment gateways can you integrate?',
      a: 'Stripe is my default for international stores. I also integrate PayPal and local or regional gateways where the business needs them, and I make sure refunds, receipts and failed payments are handled cleanly.',
    },
    {
      q: 'Will my store be fast on mobile?',
      a: 'Yes. Product images are resized and compressed, pages load only the code they need, and I measure Core Web Vitals on a throttled phone connection before launch, because most shoppers browse on mobile.',
    },
    {
      q: 'Can you redesign my existing online store?',
      a: 'Yes. I keep your products, customers and order history, set up redirects so search rankings are protected, and rebuild the storefront and checkout with a cleaner design and faster pages.',
    },
    {
      q: 'Do you help with SEO for e-commerce?',
      a: 'The technical side, yes: clean URLs, structured product data, fast pages, sitemaps and correct canonical tags. Content and link-building strategy are best handled with a dedicated marketer, and I am happy to work alongside one.',
    },
  ],
  serviceType: 'E-commerce website development',
}
