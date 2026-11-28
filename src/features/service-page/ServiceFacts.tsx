import type { CSSProperties, ReactNode } from 'react'
import type { ServicePage } from '@/content/services/types'
import { Check } from '@/shared/ui/icons'
import { TechIcon } from '@/shared/ui/TechIcon'
import { flags } from './flags'

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path className="draw" pathLength={1} d={d} />
  </svg>
)
const icons = {
  target: icon('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 12h.01'),
  box: icon('M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10'),
  code: icon('M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14'),
  globe: icon('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'),
}

function Cell({ label, glyph, i, children }: { label: string; glyph: ReactNode; i: number; children: ReactNode }) {
  return (
    <div className="bg-paper p-6 sm:p-7" data-reveal data-draw style={{ '--d': `${i * 80}ms` } as CSSProperties}>
      <dt className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-muted">
        <span className="grid size-9 place-items-center rounded-xl bg-ink text-paper">{glyph}</span>
        {label}
      </dt>
      <dd className="mt-4">{children}</dd>
    </div>
  )
}

/** "At a glance": icons per label, a checklist, real stack logos and flags for where work happens. */
export function ServiceFacts({ glance }: { glance: ServicePage['glance'] }) {
  return (
    <section aria-labelledby="glance-title" className="shell pb-20 sm:pb-28">
      <h2 id="glance-title" className="eyebrow mb-6" data-reveal>
        At a glance
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-[1.5rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
        <Cell label="Best for" glyph={icons.target} i={0}>
          <p className="text-lg leading-snug tracking-[-0.01em]">{glance.bestFor}</p>
        </Cell>
        <Cell label="You get" glyph={icons.box} i={1}>
          <ul className="space-y-2">
            {glance.youGet.map((g) => (
              <li key={g} className="flex items-center gap-2.5">
                <span className="grid size-5 shrink-0 place-items-center rounded-full border border-ink" aria-hidden>
                  <Check size={11} />
                </span>
                {g}
              </li>
            ))}
          </ul>
        </Cell>
        <Cell label="Core stack" glyph={icons.code} i={2}>
          <ul className="flex flex-wrap gap-2">
            {glance.stack.map((t) => (
              <li key={t} className="chip">
                <TechIcon name={t} />
                {t}
              </li>
            ))}
          </ul>
        </Cell>
        <Cell label="Working style" glyph={icons.globe} i={3}>
          <div className="flags space-y-3">
            <p className="flex items-center gap-2.5">
              {flags.pk}
              Remote from Lahore, Pakistan
            </p>
            <div>
              <p className="text-sm text-muted">Clients in</p>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                {(['us', 'gb', 'ae'] as const).map((c) => (
                  <span key={c} className="flex items-center gap-1.5 text-sm">
                    {flags[c]}
                    {c === 'us' ? 'USA' : c === 'gb' ? 'UK' : 'UAE'}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </Cell>
      </dl>
    </section>
  )
}
