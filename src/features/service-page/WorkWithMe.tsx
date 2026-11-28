import type { CSSProperties } from 'react'
import type { RequestCard } from '@/content/services/types'
import { PortraitCards } from '@/features/portrait/PortraitCards'
import { Check } from '@/shared/ui/icons'

type Props = { request: RequestCard; next: { name: string; href: string } }

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
const POINTS = [
  'One developer from design to deployment, so nothing gets lost between handovers.',
  'Weekly preview links and plain-language updates in one shared channel.',
  'Clean, documented code you own, with tests and monitoring from day one.',
]

/** "Why work with me": three honest points beside the portrait-and-cards composition. */
export function WorkWithMe({ request, next }: Props) {
  return (
    <section aria-labelledby="wwm-title" className="overflow-hidden py-24 sm:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
            <span className="inline-block h-px w-8 bg-current" aria-hidden />
            Working together
          </p>
          <h2 id="wwm-title" className="title-xl max-w-[12ch]" data-reveal>
            Why work with me.
          </h2>
          <ul className="mt-10 space-y-5">
            {POINTS.map((t, i) => (
              <li key={t} className="flex gap-4 text-lg leading-relaxed text-ink-2" data-reveal style={d(i * 100)}>
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-paper" aria-hidden>
                  <Check size={13} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <PortraitCards request={request} next={next} />
      </div>
    </section>
  )
}
