export type Category = 'Travel' | 'Hosting' | 'Finance' | 'Commerce' | 'Business'

export type Project = {
  slug: string
  name: string
  url: string
  category: Category
  /** One line, under ~70 characters. */
  line: string
  stack: readonly string[]
  /** Hidden until the owner confirms the build is theirs (see README). */
  show: boolean
  mobile?: boolean
}

export const projects: readonly Project[] = [
  { slug: 'mdmhost', name: 'MdmHost', url: 'https://mdmhost.com/', category: 'Hosting', line: 'Web, reseller and master-reseller hosting with an AI plan finder.', stack: ['Next.js', 'WHMCS', 'cPanel'], show: true },
  { slug: 'runracks', name: 'RunRacks', url: 'https://runracks.com/', category: 'Hosting', line: 'NVMe Linux & Windows VPS with a live cloud-panel preview.', stack: ['Next.js', 'WHMCS', 'Node.js'], show: true },
  { slug: 'avio', name: 'AvioSupportDesk', url: 'https://aviosupportdesk.com/', category: 'Travel', line: 'Travel-assistance desk with guides, fees and lead capture.', stack: ['Next.js', 'Fastify', 'PostgreSQL'], show: true },
  { slug: 'genesisfx', name: 'GenesisFX Markets', url: 'https://www.genesisfxmarkets.com/', category: 'Finance', line: 'Forex broker site with a dashboard preview and onboarding.', stack: ['Next.js', 'Tailwind', 'Motion'], show: true },
  { slug: 'greentech', name: 'GreenTech Agency', url: 'https://greentechagency.com/', category: 'Business', line: 'Digital agency site with a 3D hero, CMS and admin.', stack: ['Next.js', 'Three.js', 'CMS'], show: true },
  { slug: 'zermae', name: 'Zermaé', url: 'https://zermae.com/', category: 'Commerce', line: 'Skincare storefront with drops, wishlists and live orders.', stack: ['React', 'Node.js', 'MongoDB'], show: true },
  { slug: 'avionflight', name: 'Avion Flight Reservation', url: 'https://avionflightreservation.com/', category: 'Travel', line: 'Phone-first travel help with quoted fees and callbacks.', stack: ['Next.js', 'Tailwind'], show: true },
  { slug: 'flightbugs', name: 'Flight Bugs', url: 'https://flightbugs.com/', category: 'Travel', line: 'International flight search that hands off to phone ticketing.', stack: ['Next.js', 'i18n'], show: true },
  { slug: 'quantara', name: 'Quantara Financial', url: 'https://quantarafinancial.info/', category: 'Finance', line: 'Audit, tax and ERP advisory for the UAE, UK and USA.', stack: ['Next.js', 'Tailwind'], show: true },
  { slug: 'crav', name: 'CRAV Burgers', url: 'https://www.cravburgers.shop/', category: 'Commerce', line: 'Loud burger brand with giant type and an animated hero.', stack: ['Next.js', 'GSAP'], show: true },
  { slug: 'wizecleaner', name: 'WizeCleaner', url: 'https://www.wizecleaner.com/', category: 'Business', line: 'Cleaning services with a before/after slider and WhatsApp booking.', stack: ['Next.js', 'Vercel'], show: true },
  { slug: 'nkstudio', name: 'nk.studio', url: 'https://www.nk.studio/', category: 'Business', line: 'Branding and digital studio site.', stack: ['Next.js'], show: false },
  { slug: 'brandium', name: 'Brandium', url: 'https://www.brandium.nl/', category: 'Business', line: 'Branding and web design agency site.', stack: ['Next.js'], show: false },
  { slug: 'orbix', name: 'Orbix Studio', url: 'https://www.orbix.studio/', category: 'Business', line: 'Creative studio site.', stack: ['Next.js'], show: false },
]

export const shownProjects = projects.filter((p) => p.show)
export const categories: readonly Category[] = ['Hosting', 'Travel', 'Finance', 'Commerce', 'Business']

export const host = (url: string) => new URL(url).hostname.replace(/^www\./, '')
