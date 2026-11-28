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

      {/* Mobile: vertical track */}
      <ol className="shell space-y-0 md:hidden" data-draw>
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-5 pb-10 last:pb-0" data-reveal>
            <span className="absolute left-[1.45rem] top-12 h-[calc(100%-3rem)] border-l border-dashed border-night-line" aria-hidden />
            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-night-line p-2.5 text-paper">{stepIcons[i]}</span>
            <div className="pt-1">
              <p className="font-mono text-xs text-night-muted">0{i + 1}</p>
              <h3 className="text-2xl tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-1 text-sm text-night-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
