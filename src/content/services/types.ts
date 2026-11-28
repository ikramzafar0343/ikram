import type { ServiceKey } from '@/content/career'

export type Faq = { q: string; a: string }
/** One stop on the scrolling ribbon: a two-part title split by an icon, a short tag and a sentence. */
export type JourneyStep = { title: readonly [string, string]; icon: DeliverableIcon; tag: string; text: string }

/** Three values per metric, one per time range: [7D, 1M, ALL]. */
export type Ranged = readonly [string, string, string]
export type Kpi = { label: string; values: Ranged; /** 0–100 fill for an optional bar. */ bar?: readonly [number, number, number] }

/** Sample dashboard shown as an illustration (clearly labelled as example data). */
export type Dashboard = {
  app: string
  title: string
  subtitle: string
  status: string
  nav: readonly string[]
  kpis: readonly Kpi[]
  chartLabel: string
  /** 12 points per range, any scale. */
  series: readonly [readonly number[], readonly number[], readonly number[]]
  radar: { labels: readonly string[]; values: readonly number[] }
  activity: ReadonlyArray<readonly [time: string, text: string]>
}

/** "Request to build" story: a chat message that turns into terminal work. */
export type Story = {
  channel: string
  ask: string
  reply: string
  question: string
  options: ReadonlyArray<readonly [label: string, picked: boolean]>
  tasks: ReadonlyArray<readonly [name: string, status: string]>
  prompt: string
}

/** Floating cards around the hero illustration. */
export type HeroCards = { status: string; meta: string; track: readonly [string, string, string]; statLabel: string; statValue: string }

export type Showcase = { hero: HeroCards; journey: readonly JourneyStep[]; dashboard: Dashboard; story: Story }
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
  showcase: Showcase
  /** Brand icon keys / labels for the stack row. */
  stack: readonly string[]
  /** Project slugs from content/projects.ts shown as related work. */
  related: readonly string[]
  faqs: readonly Faq[]
  /** schema.org serviceType. */
  serviceType: string
}
