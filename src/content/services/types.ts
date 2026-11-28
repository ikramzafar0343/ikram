import type { ServiceKey } from '@/content/career'

export type Faq = { q: string; a: string }
export type Step = { title: string; text: string }
export type Deliverable = { title: string; text: string; icon: DeliverableIcon }
export type DeliverableIcon = 'layout' | 'api' | 'auth' | 'chart' | 'cart' | 'card' | 'box' | 'server' | 'shield' | 'gauge' | 'spark' | 'search' | 'chat' | 'plug' | 'code' | 'rocket'

export type ServicePage = {
  key: ServiceKey
  slug: string
  /** Short name used in nav and cards. */
  name: string
  /** H1: contains the main search phrase. */
  h1: string
  /** <title> (~55–60 chars) and meta description (~150–160 chars). */
  title: string
  description: string
  /** Answer-first summary (40–60 words). Quoted by answer engines; marked speakable. */
  answer: string
  /** "At a glance" facts — short, scannable, self-contained. */
  facts: ReadonlyArray<readonly [label: string, value: string]>
  deliverables: readonly Deliverable[]
  steps: readonly Step[]
  /** Brand icon keys / labels for the stack row. */
  stack: readonly string[]
  /** Project slugs from content/projects.ts shown as related work. */
  related: readonly string[]
  faqs: readonly Faq[]
  /** schema.org serviceType. */
  serviceType: string
}
