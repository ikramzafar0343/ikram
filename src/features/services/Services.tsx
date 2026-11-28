import type { CSSProperties } from 'react'
import { services } from '@/content/career'
import { SectionHead } from '@/shared/ui/SectionHead'
import { FeaturedIllustration, symbols } from './symbols'

// Card skins in the reference layout, all black / white / grey.
const skins = [
  'bg-night text-paper on-night',
  'bg-paper-2 text-ink',
  'bg-paper text-ink ring-1 ring-inset ring-line',
  'bg-paper-3 text-ink',
] as const

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 sm:py-32">
      <SectionHead index="02" label="Services" id="services-title" title="What I build." aside={<p>Four things, done properly.</p>} />
      <ul className="shell grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <li key={s.key} data-reveal style={{ '--d': `${i * 90}ms` } as CSSProperties}>
            <article
              data-draw
              className={`group relative flex h-full min-h-[19rem] flex-col overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-2 sm:min-h-[27rem] sm:p-7 ${skins[i % skins.length]}`}
            >
              <h3 className="relative z-10 max-w-[12ch] text-2xl leading-[1.05] tracking-[-0.035em]">{s.title}</h3>

              {i === 0 ? (
                <div className="relative z-10 my-auto px-2 py-6">
                  <FeaturedIllustration />
                </div>
              ) : (
                <div className="drift pointer-events-none absolute -bottom-8 -right-10 size-64 opacity-[0.12]">{symbols[s.key]}</div>
              )}

              <div className="relative z-10 mt-auto flex items-end justify-between gap-4">
                <p className={`max-w-[22ch] text-sm leading-relaxed ${i === 0 ? 'text-night-muted' : 'text-ink-2'}`}>{s.text}</p>
                <span className="font-mono text-xs opacity-60">0{i + 1}</span>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  )
}
