import type { ReactNode } from 'react'
import type { Dashboard } from '@/content/services/types'
import { SectionHead } from '@/shared/ui/SectionHead'
import { CommercePanels, WebPanels } from './dashPanelsA'
import { AiPanels, HostingPanels } from './dashPanelsB'
import { deliverableIcons } from './deliverableIcons'
import { KpiCard } from './dashWidgets'

const RANGES = ['7D', '1M', 'ALL'] as const

function Segmented({ name, label, items, initial }: { name: string; label: string; items: readonly string[]; initial: number }) {
  return (
    <div role="radiogroup" aria-label={label} className="seg">
      {items.map((t, i) => (
        <span key={t} className="contents">
          <input type="radio" name={name} id={`${name}-${i}`} className={`sr-only ${name === 'dash-tab' ? 'tab' : 'rng'}${i}`} defaultChecked={i === initial} />
          <label htmlFor={`${name}-${i}`}>{t}</label>
        </span>
      ))}
    </div>
  )
}

function Body({ data }: { data: Dashboard }): ReactNode {
  const p = data.panels
  switch (p.kind) {
    case 'web':
      return <WebPanels p={p} main={data.main} />
    case 'commerce':
      return <CommercePanels p={p} main={data.main} />
    case 'hosting':
      return <HostingPanels p={p} main={data.main} />
    case 'ai':
      return <AiPanels p={p} main={data.main} />
  }
}

/**
 * Sample dashboard, a different layout per service (clearly labelled example data). Tabs and time ranges
 * are real radio controls switched with CSS only (see .dash rules in service-ui.css).
 */
export function DashboardShowcase({ data }: { data: Dashboard }) {
  return (
    <section aria-labelledby="dash-title" className="overflow-hidden bg-paper-2 py-24 sm:py-32">
      <SectionHead index="03" label="Sample dashboard" id="dash-title" title="Built to be used daily." aside={<p>An interactive example with sample data. Switch the tabs and time range.</p>} />
      <div className="shell">
        <div data-observe className="dash on-night relative rounded-[1.75rem] bg-night p-1.5 text-paper shadow-[0_60px_120px_-50px_rgba(0,0,0,0.6)] sm:p-2">
          <span className="dash-glow" aria-hidden />
          <div className="grid grid-cols-[3.25rem_minmax(0,1fr)] overflow-hidden rounded-[1.4rem] bg-night-2 lg:grid-cols-[12.5rem_minmax(0,1fr)]">
            <aside className="flex flex-col items-center border-r border-night-line px-2 py-4 lg:items-stretch lg:p-4" aria-hidden>
              <p className="flex items-center gap-2 text-sm font-semibold lg:px-2">
                <span className="grid size-7 place-items-center rounded-lg bg-paper text-xs font-bold text-ink">{data.app.charAt(0).toUpperCase()}</span>
                <span className="hidden lg:inline">{data.app}</span>
              </p>
              <ul className="mt-7 space-y-0.5 text-sm">
                {data.nav.map(([n, icon], i) => (
                  <li key={n} className={`flex items-center gap-2.5 rounded-lg p-2 lg:px-2.5 ${i === 0 ? 'bg-night-3 text-paper' : 'text-night-muted'}`}>
                    <span className="size-4 shrink-0" data-draw>
                      {deliverableIcons[icon]}
                    </span>
                    <span className="hidden lg:inline">{n}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto hidden rounded-xl border border-night-line p-3 text-xs text-night-muted lg:block">
                <p className="text-paper">Sample workspace</p>
                <p className="mt-1">Example data for this demo.</p>
              </div>
            </aside>

            <div className="min-w-0 p-3 sm:p-6">
              <div className="flex items-center gap-3 border-b border-night-line pb-4" aria-hidden>
                <span className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-night-line px-3 py-2 text-xs text-night-muted">
                  <span className="size-3.5 shrink-0" data-draw>{deliverableIcons.search}</span>
                  <span className="truncate">Search…</span>
                  <span className="ml-auto rounded border border-night-line px-1.5 font-mono text-[0.6rem] max-sm:hidden">⌘K</span>
                </span>
                <span className="flex items-center gap-2 text-xs text-night-muted">
                  <span className="dot-live text-paper" />
                  <span className="max-sm:hidden">{data.status}</span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-[0.65rem] font-bold text-ink">AK</span>
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="text-2xl tracking-[-0.03em] sm:text-3xl">{data.title}</h3>
                  <p className="mt-1 text-sm text-night-muted">{data.subtitle}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Segmented name="dash-tab" label="View" items={['Overview', 'Activity']} initial={0} />
                  <Segmented name="dash-range" label="Time range" items={RANGES} initial={2} />
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
                {data.kpis.map((k, i) => (
                  <KpiCard key={k.label} kpi={k} i={i} />
                ))}
              </dl>

              <div className="panel0 mt-2.5">
                <Body data={data} />
              </div>

              <ol className="panel1 mt-2.5 divide-y divide-night-line rounded-xl border border-night-line bg-night">
                {data.activity.map(([t, text]) => (
                  <li key={t} className="flex gap-4 p-4 text-sm">
                    <span className="font-mono text-night-muted">{t}</span>
                    {text}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center font-mono text-xs text-muted">Sample data for illustration, not a client report.</p>
      </div>
    </section>
  )
}
