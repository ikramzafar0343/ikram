import type { CSSProperties } from 'react'
import type { ServicePage } from '@/content/services/types'

/** "At a glance": short self-contained facts, easy for people and answer engines to lift. */
export function ServiceFacts({ facts }: { facts: ServicePage['facts'] }) {
  return (
    <section aria-labelledby="glance-title" className="shell pb-20 sm:pb-28">
      <h2 id="glance-title" className="eyebrow mb-6" data-reveal>
        At a glance
      </h2>
      <dl className="grid gap-px overflow-hidden rounded-[1.5rem] bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([label, value], i) => (
          <div key={label} className="bg-paper p-6 sm:p-7" data-reveal style={{ '--d': `${i * 80}ms` } as CSSProperties}>
            <dt className="font-mono text-xs uppercase tracking-wider text-muted">{label}</dt>
            <dd className="mt-3 text-lg leading-snug tracking-[-0.01em]">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
