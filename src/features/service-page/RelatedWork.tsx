import type { CSSProperties } from 'react'
import { host, projects } from '@/content/projects'
import { Devices } from '@/features/work/Devices'
import { SectionHead } from '@/shared/ui/SectionHead'
import { ArrowUpRight } from '@/shared/ui/icons'

/** Live projects that show this service in production, with the same hover-to-scroll frames as the home page. */
export function RelatedWork({ slugs }: { slugs: readonly string[] }) {
  const items = slugs.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined)
  if (items.length === 0) return null
  return (
    <section aria-labelledby="related-title" className="py-24 sm:py-32">
      <SectionHead index="04" label="Proof" id="related-title" title="Live examples." aside={<p>Real sites, in production today.</p>} />
      <ul className="shell grid gap-x-6 gap-y-14 md:grid-cols-2">
        {items.map((p, i) => (
          <li key={p.slug} data-reveal style={{ '--d': `${(i % 2) * 120}ms` } as CSSProperties}>
            <Devices project={p} />
            <div className="mt-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl tracking-[-0.03em]">{p.name}</h3>
                <p className="mt-1 text-ink-2">{p.line}</p>
              </div>
              <a href={p.url} target="_blank" rel="noopener" className="btn btn-line shrink-0" aria-label={`Visit ${p.name} (${host(p.url)}), opens in a new tab`}>
                Live <ArrowUpRight size={14} />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
