import type { CSSProperties } from 'react'
import type { JourneyStep } from '@/content/services/types'
import { ProgressBox } from '@/shared/ui/ProgressBox'
import { SectionHead } from '@/shared/ui/SectionHead'
import { deliverableIcons } from './deliverableIcons'
import { gutterPath, journeyGeometry } from './journeyPath'

type Props = { steps: readonly JourneyStep[] }

function StepTitle({ step }: { step: JourneyStep }) {
  return (
    <h3 className="jr-title flex items-center justify-center gap-3 whitespace-nowrap uppercase">
      <span>{step.title[0]}</span>
      <span className="jr-icon grid size-[1.1em] shrink-0 place-items-center rounded-xl bg-ink p-[0.18em] text-paper" data-draw aria-hidden>
        {deliverableIcons[step.icon]}
      </span>
      <span>{step.title[1]}</span>
    </h3>
  )
}

/** "How it works": a thick ribbon draws down the page as you scroll and lights up each stop it reaches. */
export function Journey({ steps }: Props) {
  const g = journeyGeometry(steps.length)
  const gutter = gutterPath(steps.length)
  return (
    <section aria-labelledby="journey-title" className="overflow-hidden py-24 sm:py-32">
      <SectionHead index="02" label="How it works" id="journey-title" title="From first call to launch." aside={<p>{steps.length} stops, each one shipped and reviewed with you.</p>} />

      <ProgressBox className="jr shell relative hidden md:block" start={0.62} end={0.62}>
        <div className="relative" style={{ aspectRatio: `1000 / ${g.height}` }}>
          <svg viewBox={`0 0 1000 ${g.height}`} className="absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
            <path d={g.d} stroke="var(--color-line)" strokeWidth="14" strokeLinecap="round" />
            <path d={g.d} pathLength={1} className="jr-line" stroke="var(--color-ink)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={g.end[0]} cy={g.end[1]} r="12" className="jr-end" fill="var(--color-ink)" />
          </svg>
          <ol>
            {steps.map((s, i) => {
              const [x, y] = g.points[i] ?? [0, 0]
              return (
                <li key={s.title.join(' ')} className="jr-step absolute w-[min(34rem,46%)] -translate-x-1/2 -translate-y-[0.9em] text-center" style={{ left: `${x / 10}%`, top: `${(y / g.height) * 100}%`, '--t': (y / g.height).toFixed(3) } as CSSProperties}>
                  <StepTitle step={s} />
                  <p className="mt-3 flex flex-col items-center gap-2">
                    <span className="jr-tag inline-block rounded-full border border-ink bg-paper px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider">
                      {String(i + 1).padStart(2, '0')} · {s.tag}
                    </span>
                    <span className="max-w-[24rem] rounded-xl bg-paper px-3 py-1.5 text-sm leading-relaxed text-ink-2 shadow-[0_0_0_6px_var(--color-paper)]">{s.text}</span>
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </ProgressBox>

      <ProgressBox className="jr shell relative md:hidden" start={0.65} end={0.65}>
        <svg viewBox="0 0 60 1000" preserveAspectRatio="none" className="absolute bottom-0 left-4 top-0 w-12" fill="none" aria-hidden>
          <path d={gutter} stroke="var(--color-line)" strokeWidth="9" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          <path d={gutter} pathLength={1} className="jr-line" stroke="var(--color-ink)" strokeWidth="9" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
        <ol className="space-y-14 pl-16">
          {steps.map((s, i) => (
            <li key={s.title.join(' ')} className="jr-step" style={{ '--t': ((i + 0.3) / steps.length).toFixed(3) } as CSSProperties}>
              <span className="jr-tag inline-block rounded-full border border-ink bg-paper px-3 py-1 font-mono text-[0.6rem] uppercase tracking-wider">
                {String(i + 1).padStart(2, '0')} · {s.tag}
              </span>
              <h3 className="jr-title mt-3 flex flex-wrap items-center gap-2 uppercase">
                <span>{s.title[0]}</span>
                <span className="grid size-[1.1em] place-items-center rounded-lg bg-ink p-[0.18em] text-paper" data-draw aria-hidden>
                  {deliverableIcons[s.icon]}
                </span>
                <span>{s.title[1]}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </ProgressBox>
    </section>
  )
}
