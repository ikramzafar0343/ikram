export type Category = 'Hosting' | 'Travel' | 'Finance' | 'Commerce' | 'Business'

export type Project = {
  slug: string
  name: string
  url: string
  category: Category
  /** One line, under ~70 characters. */
  line: string
  stack: readonly string[]
  /** Height of public/projects/<slug>-full.webp (all strips are 910 px wide). */
  shotHeight: number
  show: boolean
}

export const SHOT_WIDTH = 910
export const SHOT_VIEW = 470

export const projects: readonly Project[] = [
  { slug: 'mdmhost', name: 'MdmHost', url: 'https://mdmhost.com/', category: 'Hosting', line: 'Web, reseller and master-reseller hosting with an AI plan finder.', stack: ['Next.js', 'WHMCS', 'cPanel'], shotHeight: 1598, show: true },
  { slug: 'runracks', name: 'RunRacks', url: 'https://runracks.com/', category: 'Hosting', line: 'NVMe Linux & Windows VPS with a live cloud-panel preview.', stack: ['Next.js', 'WHMCS', 'Node.js'], shotHeight: 1598, show: true },
  { slug: 'avio', name: 'AvioSupportDesk', url: 'https://aviosupportdesk.com/', category: 'Travel', line: 'Travel-assistance desk with guides, fees and lead capture.', stack: ['Next.js', 'Fastify', 'PostgreSQL'], shotHeight: 1598, show: true },
  { slug: 'orbix', name: 'Orbix Studio', url: 'https://www.orbix.studio/', category: 'Business', line: 'Product design & dev agency for B2B SaaS companies.', stack: ['Product design', 'Web design', 'SaaS'], shotHeight: 1598, show: true },
  { slug: 'greentech', name: 'GreenTech Agency', url: 'https://greentechagency.com/', category: 'Business', line: 'Digital agency site with a 3D hero, CMS and admin.', stack: ['Next.js', 'Three.js', 'CMS'], shotHeight: 1598, show: true },
  { slug: 'zermae', name: 'Zermaé', url: 'https://zermae.com/', category: 'Commerce', line: 'Skincare storefront with drops, wishlists and live orders.', stack: ['React', 'Node.js', 'MongoDB'], shotHeight: 1598, show: true },
  { slug: 'nkstudio', name: 'nk.studio', url: 'https://www.nk.studio/', category: 'Business', line: 'Branding and digital studio for ambitious organizations.', stack: ['Branding', 'Web design', 'Motion'], shotHeight: 1598, show: true },
  { slug: 'brandium', name: 'Brandium', url: 'https://www.brandium.nl/', category: 'Business', line: 'Amsterdam branding and web design agency site.', stack: ['Branding', 'Web design'], shotHeight: 1599, show: true },
  { slug: 'genesisfx', name: 'GenesisFX Markets', url: 'https://www.genesisfxmarkets.com/', category: 'Finance', line: 'Forex broker site with a dashboard preview and onboarding.', stack: ['Next.js', 'Tailwind', 'Motion'], shotHeight: 470, show: true },
  { slug: 'quantara', name: 'Quantara Financial', url: 'https://quantarafinancial.info/', category: 'Finance', line: 'Audit, tax and ERP advisory for the UAE, UK and USA.', stack: ['Next.js', 'Tailwind'], shotHeight: 1222, show: true },
  { slug: 'avionflight', name: 'Avion Flight Reservation', url: 'https://avionflightreservation.com/', category: 'Travel', line: 'Phone-first travel help with quoted fees and callbacks.', stack: ['Next.js', 'Tailwind'], shotHeight: 1598, show: true },
  { slug: 'flightbugs', name: 'Flight Bugs', url: 'https://flightbugs.com/', category: 'Travel', line: 'International flight search that hands off to phone ticketing.', stack: ['Next.js', 'i18n'], shotHeight: 1598, show: true },
  { slug: 'crav', name: 'CRAV Burgers', url: 'https://www.cravburgers.shop/', category: 'Commerce', line: 'Loud burger brand with giant type and an animated hero.', stack: ['Next.js', 'GSAP'], shotHeight: 1598, show: true },
  { slug: 'wizecleaner', name: 'WizeCleaner', url: 'https://www.wizecleaner.com/', category: 'Business', line: 'Cleaning services with a before/after slider and WhatsApp booking.', stack: ['Next.js', 'Vercel'], shotHeight: 1598, show: true },
]

export const shownProjects = projects.filter((p) => p.show)
export const categories: readonly Category[] = ['Hosting', 'Travel', 'Finance', 'Commerce', 'Business']

export const host = (url: string) => new URL(url).hostname.replace(/^www\./, '')
