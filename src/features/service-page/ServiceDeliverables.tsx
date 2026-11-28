import type { CSSProperties } from 'react'
import type { Deliverable } from '@/content/services/types'
import { SectionHead } from '@/shared/ui/SectionHead'
import { deliverableIcons } from './deliverableIcons'

/** What the client receives: six cards whose line icons draw in, flooding to black on hover. */
export function ServiceDeliverables({ items }: { items: readonly Deliverable[] }) {
  return (
    <section aria-labelledby="deliver-title" className="py-20 sm:py-28">
      <SectionHead index="01" label="What you get" id="deliver-title" title="What's included." aside={<p>Standard on every project I ship.</p>} />
      <ul className="shell grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((d, i) => (
          <li key={d.title} data-reveal style={{ '--d': `${(i % 3) * 90}ms` } as CSSProperties}>
            <article data-draw className="svc-card group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-paper-2 p-7 text-ink transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-1.5">
              <span className="svc-flood absolute inset-0 bg-night" aria-hidden />
              <span className="svc-title relative z-10 size-10">{deliverableIcons[d.icon]}</span>
              <h3 className="svc-title relative z-10 mt-10 text-2xl leading-tight tracking-[-0.03em]">{d.title}</h3>
              <p className="svc-text relative z-10 mt-3 leading-relaxed text-ink-2">{d.text}</p>
              <span className="svc-title absolute right-7 top-7 z-10 font-mono text-xs opacity-70" aria-hidden>0{i + 1}</span>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
