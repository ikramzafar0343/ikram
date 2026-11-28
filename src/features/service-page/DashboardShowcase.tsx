import type { CSSProperties } from 'react'
import type { Dashboard } from '@/content/services/types'
import { SectionHead } from '@/shared/ui/SectionHead'
import { LineChart, Radar } from './dashCharts'

const RANGES = ['7D', '1M', 'ALL'] as const

/**
 * Sample dashboard (clearly labelled example data). Tabs and time ranges are real radio controls,
 * switched with CSS only (see .dash rules in service-ui.css), so no extra JavaScript ships.
 */
export function DashboardShowcase({ data }: { data: Dashboard }) {
  return (
    <section aria-labelledby="dash-title" className="overflow-hidden bg-paper-2 py-24 sm:py-32">
      <SectionHead index="03" label="Sample dashboard" id="dash-title" title="Built to be used daily." aside={<p>An interactive example with sample data. Switch the tabs and time range.</p>} />
      <div className="shell">
        <div data-observe className="dash on-night relative rounded-[1.75rem] bg-night p-1.5 text-paper shadow-[0_60px_120px_-50px_rgba(0,0,0,0.6)] sm:p-2">
          <span className="dash-glow" aria-hidden />
          <div className="grid overflow-hidden rounded-[1.4rem] bg-night-2 md:grid-cols-[13rem_minmax(0,1fr)]">
            <aside className="hidden border-r border-night-line p-5 md:block" aria-hidden>
              <p className="flex items-center gap-2 font-semibold">
                <span className="grid size-7 place-items-center rounded-lg bg-paper text-xs font-bold text-ink">{data.app.charAt(0).toUpperCase()}</span>
                {data.app}
              </p>
              <ul className="mt-8 space-y-1 text-sm">
                {data.nav.map((n, i) => (
                  <li key={n} className={`flex items-center justify-between rounded-lg px-3 py-2 ${i === 0 ? 'bg-night-3 text-paper' : 'text-night-muted'}`}>
                    {n}
                    {i === 2 ? <span className="rounded-full border border-night-line px-1.5 text-[0.6rem]">New</span> : null}
                  </li>
                ))}
              </ul>
            </aside>

            <div className="min-w-0 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-night-muted">
                <span aria-hidden>
                  Dashboard / <span className="text-paper">Overview</span>
                </span>
                <span className="flex items-center gap-2">
                  <span className="dot-live text-paper" aria-hidden />
                  {data.status}
                </span>
              </div>
              <h3 className="mt-5 text-2xl tracking-[-0.03em] sm:text-3xl">{data.title}</h3>
              <p className="mt-1 text-sm text-night-muted">{data.subtitle}</p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div role="radiogroup" aria-label="View" className="seg">
                  {['Overview', 'Activity'].map((t, i) => (
                    <span key={t} className="contents">
                      <input type="radio" name="dash-tab" id={`dash-tab-${i}`} className={`sr-only tab${i}`} defaultChecked={i === 0} />
                      <label htmlFor={`dash-tab-${i}`}>{t}</label>
                    </span>
                  ))}
                </div>
                <div role="radiogroup" aria-label="Time range" className="seg">
                  {RANGES.map((r, i) => (
                    <span key={r} className="contents">
                      <input type="radio" name="dash-range" id={`dash-range-${i}`} className={`sr-only rng${i}`} defaultChecked={i === 2} />
                      <label htmlFor={`dash-range-${i}`}>{r}</label>
                    </span>
                  ))}
                </div>
              </div>

              <div className="panel0 mt-6">
                <dl className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
                  {data.kpis.map((k, i) => (
                    <div key={k.label} className="kpi rounded-xl border border-night-line bg-night p-4" style={{ '--k': `${i * 90}ms` } as CSSProperties}>
                      <dt className="text-xs text-night-muted">{k.label}</dt>
                      <dd className="mt-1.5 overflow-hidden text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
                        {k.values.map((v, j) => (
                          <span key={j} className={`v rg rg${j}`}>
                            {v}
                          </span>
                        ))}
                      </dd>
                      {k.bar ? (
                        <span className="mt-3 block h-1 overflow-hidden rounded-full bg-night-3" aria-hidden>
                          <span className="bar block h-full origin-left rounded-full bg-paper" style={{ '--b0': k.bar[0] / 100, '--b1': k.bar[1] / 100, '--b2': k.bar[2] / 100 } as CSSProperties} />
                        </span>
                      ) : null}
                    </div>
                  ))}
                </dl>
                <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
                  <div className="rounded-xl border border-night-line bg-night p-4 sm:p-5">
                    <p className="text-sm text-night-muted">{data.chartLabel}</p>
                    <div className="mt-4">
                      <LineChart series={data.series} />
                    </div>
                  </div>
                  <div className="rounded-xl border border-night-line bg-night p-4 sm:p-5">
                    <p className="text-sm text-night-muted">Health score</p>
                    <Radar radar={data.radar} />
                  </div>
                </div>
              </div>

              <ol className="panel1 mt-6 divide-y divide-night-line rounded-xl border border-night-line bg-night">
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
