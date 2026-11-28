import type { CSSProperties } from 'react'
import type { JourneyStep } from '@/content/services/types'
import { ProgressBox } from '@/shared/ui/ProgressBox'
import { SectionHead } from '@/shared/ui/SectionHead'
import { deliverableIcons } from './deliverableIcons'
import { journeyGeometry, MOBILE } from './journeyPath'

type Props = { steps: readonly JourneyStep[] }

const num = (i: number) => String(i + 1).padStart(2, '0')

function Title({ step, align }: { step: JourneyStep; align: 'start' | 'end' }) {
  return (
    <h3 className={`jr-title flex flex-wrap items-center gap-x-3 gap-y-1 uppercase ${align === 'end' ? 'justify-end' : ''}`}>
      <span>{step.title[0]}</span>
      <span className="jr-icon grid size-[1.05em] shrink-0 place-items-center rounded-[0.3em] bg-ink p-[0.17em] text-paper" data-draw aria-hidden>
        {deliverableIcons[step.icon]}
      </span>
      <span>{step.title[1]}</span>
    </h3>
  )
}

/**
 * "How it works": a ribbon draws down a weaving centre spine as you scroll. Each stop's marker fills
 * when the line reaches it, then its title, tag and text fade up. Text alternates sides of the spine.
 */
export function Journey({ steps }: Props) {
  const g = journeyGeometry(steps.length)
  const m = journeyGeometry(steps.length, MOBILE)
  return (
    <section aria-labelledby="journey-title" className="overflow-hidden py-24 sm:py-32">
      <SectionHead index="02" label="How it works" id="journey-title" title="From first call to launch." aside={<p>{steps.length} stops, each one shipped and reviewed with you.</p>} />

      <ProgressBox className="jr shell relative hidden md:block" start={0.6} end={0.6}>
        <div className="relative" style={{ aspectRatio: `1000 / ${g.height}` }}>
          <svg viewBox={`0 0 1000 ${g.height}`} className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            <path d={g.d} stroke="var(--color-line)" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
            <path d={g.d} pathLength={1} data-track className="jr-line" stroke="var(--color-ink)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            {g.points.map(([x, y], i) => (
              <g key={i} className="jr-node" style={{ '--t': (y / g.height).toFixed(3) } as CSSProperties}>
                <circle cx={x} cy={y} r="15" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2" />
                <circle cx={x} cy={y} r="7" fill="var(--color-ink)" className="jr-node-fill" />
              </g>
            ))}
            <circle r="9" cx={-40} cy={-40} data-head className="jr-head" fill="var(--color-ink)" stroke="var(--color-paper)" strokeWidth="3" />
          </svg>
          <ol>
            {steps.map((s, i) => {
              const [x, y] = g.points[i] ?? [0, 0]
              const right = i % 2 === 0
              const pos: CSSProperties = right ? { left: `${x / 10 + 4.5}%` } : { right: `${100 - x / 10 + 4.5}%` }
              return (
                <li
                  key={s.title.join(' ')}
                  className={`jr-step absolute w-[40%] ${right ? 'text-left' : 'text-right'}`}
                  style={{ ...pos, top: `${(y / g.height) * 100}%`, '--t': (y / g.height).toFixed(3) } as CSSProperties}
                >
                  <div className="-translate-y-[0.55em]">
                    <Title step={s} align={right ? 'start' : 'end'} />
                    <p className={`mt-3 flex flex-col gap-2.5 ${right ? 'items-start' : 'items-end'}`}>
                      <span className="jr-tag inline-block rounded-full border border-ink px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider">
                        {num(i)} · {s.tag}
                      </span>
                      <span className="max-w-[24rem] text-[0.95rem] leading-relaxed text-ink-2">{s.text}</span>
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </ProgressBox>

      <ProgressBox className="jr shell relative md:hidden" start={0.62} end={0.62}>
        <div className="relative" style={{ aspectRatio: `400 / ${m.height}` }}>
          <svg viewBox={`0 0 400 ${m.height}`} className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            <path d={m.d} stroke="var(--color-line)" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
            <path d={m.d} pathLength={1} data-track className="jr-line" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            {m.points.map(([x, y], i) => (
              <g key={i} className="jr-node" style={{ '--t': (y / m.height).toFixed(3) } as CSSProperties}>
                <circle cx={x} cy={y} r="12" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2" />
                <circle cx={x} cy={y} r="5.5" fill="var(--color-ink)" className="jr-node-fill" />
              </g>
            ))}
            <circle r="7.5" cx={-40} cy={-40} data-head className="jr-head" fill="var(--color-ink)" stroke="var(--color-paper)" strokeWidth="2.5" />
          </svg>
          <ol>
            {steps.map((s, i) => {
              const [, y] = m.points[i] ?? [0, 0]
              return (
                <li key={s.title.join(' ')} className="jr-step absolute left-[25%] right-0" style={{ top: `${(y / m.height) * 100}%`, '--t': (y / m.height).toFixed(3) } as CSSProperties}>
                  <div className="-translate-y-3">
                    <span className="jr-tag inline-block rounded-full border border-ink px-3 py-1 font-mono text-[0.6rem] uppercase tracking-wider">
                      {num(i)} · {s.tag}
                    </span>
                    <div className="mt-3">
                      <Title step={s} align="start" />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.text}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </ProgressBox>
    </section>
  )
}
