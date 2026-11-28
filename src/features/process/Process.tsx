import type { CSSProperties } from 'react'
import { steps } from '@/content/career'
import { SectionHead } from '@/shared/ui/SectionHead'
import { stepIcons } from './stepIcons'

// A smooth curve through four waypoints (viewBox 1000 × 360).
const points = [
  [90, 80],
  [370, 150],
  [630, 220],
  [910, 290],
] as const
const PATH = 'M90 80 C 230 80, 250 150, 370 150 S 520 220, 630 220 S 790 290, 910 290'

// Mobile: an S-curve down a 400 × 980 box through four alternating waypoints.
const mobilePoints = [
  [70, 110],
  [330, 360],
  [70, 610],
  [330, 860],
] as const
const MOBILE_PATH = 'M70 110 C 70 240, 330 230, 330 360 S 70 480, 70 610 S 330 730, 330 860'

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="overflow-hidden bg-night py-24 text-paper on-night sm:py-32">
      <SectionHead index="04" label="Process" id="process-title" title="How I work." aside={<p>Four steps. No surprises.</p>} />

      {/* Desktop: animated path with a looping light trail */}
      <div className="shell hidden md:block" data-draw data-observe>
        <div className="relative">
          <svg viewBox="0 0 1000 360" className="w-full" fill="none" aria-hidden>
            <defs>
              <mask id="trail" maskUnits="userSpaceOnUse">
                <path d={PATH} pathLength={1} stroke="#fff" strokeWidth="22" strokeLinecap="round" className="trail-mask" />
              </mask>
            </defs>
            <path d={PATH} stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="7 7" />
            <path d={PATH} stroke="#ffffff" strokeWidth="2" strokeDasharray="7 7" mask="url(#trail)" />
            {points.map(([x, y], i) => (
              <g key={x} className="pop" style={{ '--sd': `${300 + i * 250}ms` } as CSSProperties}>
                <circle cx={x} cy={y} r="13" fill="#0a0a0a" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx={x} cy={y} r="5" fill="#ffffff" />
              </g>
            ))}
          </svg>
          {steps.map((s, i) => {
            const [x, y] = points[i] ?? [0, 0]
            return (
              <div key={s.title} className="absolute w-48 -translate-x-1/2" style={{ left: `${x / 10}%`, top: `${(y / 360) * 100}%` }}>
                <div className="absolute bottom-[calc(100%+1.6rem)] left-1/2 size-14 -translate-x-1/2 text-paper" style={{ '--sd': `${400 + i * 250}ms` } as CSSProperties}>
                  {stepIcons[i]}
                </div>
                <div className="pt-8 text-center" data-reveal style={{ '--d': `${i * 120}ms` } as CSSProperties}>
                  <p className="font-mono text-xs text-night-muted">0{i + 1}</p>
                  <h3 className="mt-1 text-2xl tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-1 text-sm text-night-muted">{s.text}</p>
                </div>
              </div>
            )
          })}
        </div>
        <div className="h-24" aria-hidden />
      </div>

      {/* Mobile: the same animated path, winding down the screen with steps alternating sides */}
      <div className="shell md:hidden" data-draw data-observe>
        <div className="relative mx-auto max-w-sm">
          <svg viewBox="0 0 400 980" className="w-full" fill="none" aria-hidden>
            <defs>
              <mask id="trail-m" maskUnits="userSpaceOnUse">
                <path d={MOBILE_PATH} pathLength={1} stroke="#fff" strokeWidth="26" strokeLinecap="round" className="trail-mask" />
              </mask>
            </defs>
            <path d={MOBILE_PATH} stroke="#ffffff" strokeOpacity="0.16" strokeWidth="2" strokeDasharray="8 8" />
            <path d={MOBILE_PATH} stroke="#ffffff" strokeWidth="2.5" strokeDasharray="8 8" mask="url(#trail-m)" />
          </svg>
          {steps.map((s, i) => {
            const [x, y] = mobilePoints[i] ?? [0, 0]
            const left = x < 200
            return (
              <div key={s.title} className="absolute" style={{ left: `${x / 4}%`, top: `${(y / 980) * 100}%` }}>
                <span
                  className="pop absolute grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-night-line bg-night p-3 text-paper"
                  style={{ '--sd': `${300 + i * 250}ms` } as CSSProperties}
                >
                  {stepIcons[i]}
                </span>
                <div
                  data-reveal
                  className={`absolute top-0 w-[9.5rem] -translate-y-1/2 ${left ? 'left-11 text-left' : 'right-11 text-right'}`}
                  style={{ '--d': `${i * 120}ms` } as CSSProperties}
                >
                  <p className="font-mono text-xs text-night-muted">0{i + 1}</p>
                  <h3 className="text-2xl tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-night-muted">{s.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
