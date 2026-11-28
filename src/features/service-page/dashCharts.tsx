import type { Dashboard } from '@/content/services/types'

const W = 600
const H = 200

function linePath(values: readonly number[]) {
  const max = Math.max(...values) * 1.1
  const min = Math.min(...values) * 0.8
  const step = W / (values.length - 1)
  const pts = values.map((v, i) => [i * step, H - ((v - min) / (max - min || 1)) * H] as const)
  let d = ''
  pts.forEach(([x, y], i) => {
    if (i === 0) {
      d = `M${x} ${y.toFixed(1)}`
      return
    }
    const [px, py] = pts[i - 1] ?? [x, y]
    const cx = (px + x) / 2
    d += ` C ${cx} ${py.toFixed(1)}, ${cx} ${y.toFixed(1)}, ${x} ${y.toFixed(1)}`
  })
  return d
}

/** Smoothed line + area chart, one per time range; CSS shows the selected range and redraws it. */
export function LineChart({ series }: { series: Dashboard['series'] }) {
  return (
    <svg viewBox={`0 0 ${W} ${H + 10}`} className="w-full overflow-visible" fill="none" aria-hidden>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="var(--color-night-line)" strokeDasharray="4 6" />
      ))}
      {series.map((s, i) => {
        const d = linePath(s)
        return (
          <g key={i} className={`rg rg${i}`}>
            <path d={`${d} L ${W} ${H + 10} L 0 ${H + 10} Z`} className="dash-area" fill="url(#dash-fade)" />
            <path d={d} pathLength={1} className="dash-line" stroke="var(--color-paper)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )
      })}
      <defs>
        <linearGradient id="dash-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/** Five-axis radar: grid, a value polygon that draws in, and labelled corners. */
export function Radar({ radar }: { radar: Dashboard['radar'] }) {
  const n = radar.labels.length
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2
    return [100 + Math.cos(a) * r * 70, 100 + Math.sin(a) * r * 70] as const
  }
  const ring = (r: number) => radar.labels.map((_, i) => pt(i, r).join(',')).join(' ')
  const value = radar.values.map((v, i) => pt(i, v).join(',')).join(' ')
  return (
    <svg viewBox="-30 -10 260 220" className="w-full" fill="none" aria-hidden>
      {[1, 0.66, 0.33].map((r) => (
        <polygon key={r} points={ring(r)} stroke="var(--color-night-line)" />
      ))}
      {radar.labels.map((l, i) => {
        const [x, y] = pt(i, 1)
        const [lx, ly] = pt(i, 1.28)
        return (
          <g key={l}>
            <line x1="100" y1="100" x2={x} y2={y} stroke="var(--color-night-line)" />
            <text x={lx} y={ly} fill="var(--color-night-muted)" fontSize="10" textAnchor="middle" dominantBaseline="middle">
              {l}
            </text>
          </g>
        )
      })}
      <polygon points={value} pathLength={1} className="dash-radar" fill="rgba(255,255,255,0.12)" stroke="var(--color-paper)" strokeWidth="1.8" />
      {radar.values.map((v, i) => {
        const [x, y] = pt(i, v)
        return <circle key={i} cx={x} cy={y} r="3" fill="var(--color-paper)" className="dash-dot" />
      })}
    </svg>
  )
}
