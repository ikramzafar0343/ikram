import type { CSSProperties, ReactNode } from 'react'
import type { Kpi, MainChart } from '@/content/services/types'

/** Card used for every dashboard widget. */
export function Panel({ title, meta, children, className }: { title: string; meta?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-night-line bg-night p-4 sm:p-5 ${className ?? ''}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{title}</p>
        {meta ? <span className="font-mono text-[0.65rem] text-night-muted">{meta}</span> : null}
      </div>
      {children}
    </div>
  )
}

/** Shows one of three range-specific children; CSS picks the one matching the checked range. */
export function Ranged({ items, as = 'span', className }: { items: readonly ReactNode[]; as?: 'span' | 'div'; className?: string }) {
  const Tag = as
  return (
    <>
      {items.map((it, i) => (
        <Tag key={i} className={`rg rg${i} ${className ?? ''}`}>
          {it}
        </Tag>
      ))}
    </>
  )
}

function sparkPath(points: readonly number[], w: number, h: number) {
  const max = Math.max(...points)
  const min = Math.min(...points)
  return points.map((v, i) => `${i ? 'L' : 'M'}${((i / (points.length - 1)) * w).toFixed(1)} ${(h - ((v - min) / (max - min || 1)) * h).toFixed(1)}`).join(' ')
}

/** Stat card: label, range values, change and a sparkline that draws in. */
export function KpiCard({ kpi, i }: { kpi: Kpi; i: number }) {
  return (
    <div className="kpi rounded-xl border border-night-line bg-night p-4" style={{ '--k': `${i * 90}ms` } as CSSProperties}>
      <dt className="text-xs text-night-muted">{kpi.label}</dt>
      <dd>
        <span className="mt-1.5 flex flex-wrap items-end justify-between gap-x-2 gap-y-1">
          <span className="overflow-hidden whitespace-nowrap text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
            <Ranged items={kpi.values} className="v" />
          </span>
          <svg viewBox="0 0 64 22" className="h-6 w-16 shrink-0 overflow-visible" fill="none" aria-hidden>
            <path d={sparkPath(kpi.spark, 64, 22)} pathLength={1} className="dash-line" stroke="var(--color-paper)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="mt-2 block font-mono text-[0.65rem] text-night-muted">
          <Ranged items={kpi.delta.map((d) => `${d.startsWith('−') ? '↓' : d.startsWith('+') ? '↑' : '•'} ${d.replace(/^[+−]/, '')}`)} /> vs prev.
        </span>
      </dd>
    </div>
  )
}

/** Column chart with axis labels and a hover/focus value for each bar. */
export function Bars({ main }: { main: MainChart }) {
  return (
    <Ranged
      as="div"
      items={main.series.map((s, r) => {
        const max = Math.max(...s) * 1.12
        const labels = main.labels[r] ?? []
        return (
          <div key={r} className="flex h-44 items-end gap-1.5 border-b border-night-line sm:gap-2">
            {s.map((v, i) => (
              <div key={i} className="bar-col group/bar relative flex h-full flex-1 flex-col justify-end" tabIndex={0} aria-label={`${labels[i] ?? ''}: ${v}`}>
                <span className="bar-tip pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 -translate-y-full rounded-md bg-paper px-1.5 py-0.5 font-mono text-[0.6rem] text-ink">{v}</span>
                <span className="col block w-full origin-bottom rounded-t-[4px] bg-paper/85 transition-colors group-hover/bar:bg-paper" style={{ height: `${(v / max) * 100}%`, '--c': `${i * 40}ms` } as CSSProperties} />
                <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 font-mono text-[0.55rem] text-night-muted">{labels[i]}</span>
              </div>
            ))}
          </div>
        )
      })}
    />
  )
}

function smooth(values: readonly number[], w: number, h: number) {
  const max = Math.max(...values) * 1.1
  const min = Math.min(...values) * 0.85
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - ((v - min) / (max - min || 1)) * h] as const)
  return pts.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y.toFixed(1)}`
    const [px, py] = pts[i - 1] ?? [x, y]
    const cx = (px + x) / 2
    return `${d} C ${cx} ${py.toFixed(1)}, ${cx} ${y.toFixed(1)}, ${x} ${y.toFixed(1)}`
  }, '')
}

/** Smoothed area chart with x labels; one per range. */
export function Area({ main }: { main: MainChart }) {
  const W = 600
  const H = 170
  return (
    <Ranged
      as="div"
      items={main.series.map((s, r) => {
        const d = smooth(s, W, H)
        return (
          <div key={r}>
            <svg viewBox={`0 0 ${W} ${H + 4}`} className="w-full overflow-visible" fill="none" aria-hidden>
              {[0.25, 0.5, 0.75].map((f) => (
                <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--color-night-line)" strokeDasharray="3 6" />
              ))}
              <path d={`${d} L ${W} ${H + 4} L 0 ${H + 4} Z`} className="dash-area" fill={`url(#area-fade-${r})`} />
              <path d={d} pathLength={1} className="dash-line" stroke="var(--color-paper)" strokeWidth="2.4" strokeLinecap="round" />
              <defs>
                <linearGradient id={`area-fade-${r}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
                  <stop offset="1" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
            <div className="mt-2 flex justify-between font-mono text-[0.55rem] text-night-muted">
              {(main.labels[r] ?? []).map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          </div>
        )
      })}
    />
  )
}

/** Small label pill used for plan names and order states. */
export function Pill({ children, solid }: { children: ReactNode; solid?: boolean }) {
  return <span className={`inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${solid ? 'bg-paper text-ink' : 'border border-night-line text-night-muted'}`}>{children}</span>
}
