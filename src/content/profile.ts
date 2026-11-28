export type SocialLink = { label: string; href: string; icon: 'github' | 'linkedinin' | 'instagram' | 'whatsapp' }

export const profile = {
  name: 'Ikram Zafar',
  role: 'Full Stack Developer',
  location: 'Lahore, Pakistan',
  pitch: 'I design and build fast, reliable web products — from the first sketch to the server they run on.',
  avatar: { src: '/images/ikram.webp', width: 480, height: 480 },
  email: 'ikramzafar.0343@gmail.com',
  phoneDisplay: '0307-9222055',
  phoneHref: 'tel:+923079222055',
  whatsapp: 'https://wa.me/923079222055?text=Hello%20Ikram%2C%20I%20saw%20your%20portfolio',
  cv: '/ikram-zafar-cv.pdf',
  source: 'https://github.com/ikramzafar0343/ikram',
  siteUrl: 'https://ikramzafar.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ikramzafar0343', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ikram-zafar-l1f21bsse0343/', icon: 'linkedinin' },
    { label: 'Instagram', href: 'https://www.instagram.com/ikramzafar_/', icon: 'instagram' },
    { label: 'WhatsApp', href: 'https://wa.me/923079222055', icon: 'whatsapp' },
  ] satisfies SocialLink[],
} as const

/** On the home page links are in-page anchors; elsewhere they point back to "/#section" (Services → hub page). */
/** Section links resolve to the home page from subpages; page links ("/services/") stay as they are. */
export const navHref = (href: string, base: '' | '/') => (href.startsWith('#') && base === '/' ? `/${href}` : href)

export const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '/services/' },
  { label: 'Process', href: '#process' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
] as const
