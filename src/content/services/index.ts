import { aiService } from './ai'
import { commerceService } from './commerce'
import { hostingService } from './hosting'
import type { Faq, ServicePage } from './types'
import { webService } from './web'

export type { ServicePage } from './types'

export const servicePages: readonly ServicePage[] = [webService, commerceService, hostingService, aiService]

export const serviceBySlug = (slug: string) => servicePages.find((s) => s.slug === slug)
export const serviceHref = (s: Pick<ServicePage, 'slug'>) => `/services/${s.slug}/`

export const servicesIndex = {
  title: 'Services — Web Apps, E-commerce, Hosting & AI | Ikram Zafar',
  description:
    'Full stack development services by Ikram Zafar: custom web apps and SaaS, e-commerce stores, hosting platforms and WHMCS, and AI features for existing products.',
  answer:
    'I offer four services: custom web apps and SaaS products, e-commerce websites, hosting platforms with WHMCS and server automation, and AI features for existing products. I handle design, development and deployment end to end, working remotely from Lahore, Pakistan, with clients in the US, UK and UAE.',
}

export const generalFaqs: readonly Faq[] = [
  {
    q: 'Who is Ikram Zafar?',
    a: 'Ikram Zafar is a full stack developer based in Lahore, Pakistan. He is a Full Stack Developer at MdmHost and Director of GreenTech Agency, and has designed and built more than a dozen live websites and web apps across hosting, travel, finance and e-commerce.',
  },
  {
    q: 'What does a full stack developer do for my project?',
    a: 'A full stack developer handles every layer of a web product: the interface people use, the server and API behind it, the database, and deployment. You work with one person who owns the whole build instead of coordinating several specialists.',
  },
  {
    q: 'How do I start a project with you?',
    a: 'Send a short message through the contact form, by email or on WhatsApp describing what you want to build. I reply within a day, usually with a few questions and a suggested next step such as a short scoping call.',
  },
]
