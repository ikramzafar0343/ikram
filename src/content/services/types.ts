import type { ServiceKey } from '@/content/career'

export type Faq = { q: string; a: string }
/** One stop on the scrolling ribbon: a two-part title split by an icon, a short tag and a sentence. */
export type JourneyStep = { title: readonly [string, string]; icon: DeliverableIcon; tag: string; text: string }

/** Three values per metric, one per time range: [7D, 1M, ALL]. */
export type Ranged = readonly [string, string, string]
export type Kpi = { label: string; values: Ranged; delta: Ranged; /** Sparkline points, any scale. */ spark: readonly number[] }
type Three<T> = readonly [T, T, T]
export type MainChart = { label: string; labels: Three<readonly string[]>; series: Three<readonly number[]> }

export type DashPanels =
  | { kind: 'web'; retention: ReadonlyArray<readonly number[]>; customers: ReadonlyArray<readonly [name: string, plan: string, mrr: string, status: string]> }
  | {
      kind: 'commerce'
      funnel: ReadonlyArray<readonly [stage: string, value: number]>
      products: ReadonlyArray<readonly [name: string, sold: string, revenue: string, icon: DeliverableIcon]>
      orders: ReadonlyArray<readonly [id: string, customer: string, total: string, status: string]>
    }
  | {
      kind: 'hosting'
      nodes: ReadonlyArray<readonly [name: string, cpu: number, ram: number, disk: number]>
      plans: ReadonlyArray<readonly [plan: string, count: number]>
      queue: ReadonlyArray<readonly [service: string, step: number]>
      logs: readonly string[]
    }
  | {
      kind: 'ai'
      convo: { q: string; a: string; sources: readonly string[]; confidence: number }
      intents: ReadonlyArray<readonly [intent: string, share: number]>
      /** One character per eval: "p" pass, "f" fail. */
      evals: string
    }

/** Sample dashboard shown as an illustration (clearly labelled as example data). */
export type Dashboard = {
  app: string
  title: string
  subtitle: string
  status: string
  nav: ReadonlyArray<readonly [label: string, icon: DeliverableIcon]>
  kpis: readonly Kpi[]
  main: MainChart
  panels: DashPanels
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

/** Card text for the photo section: the kind of request this service usually starts with. */
export type RequestCard = { title: string; meta: string }

export type Showcase = { hero: HeroCards; request: RequestCard; journey: readonly JourneyStep[]; dashboard: Dashboard; story: Story }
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
  /** "At a glance": who it suits, what ships, and the stack (rendered with logos). Working style is shared. */
  glance: { bestFor: string; youGet: readonly string[]; stack: readonly string[] }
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
