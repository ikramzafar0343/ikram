import Link from 'next/link'
import { serviceHref, servicePages } from '@/content/services'
import { ArrowRight } from '@/shared/ui/icons'
import { symbols } from '@/features/services/symbols'
import { serviceArt } from './serviceArt'

type Props = { current?: string; heading?: string; index?: string }

/** Card grid linking to each service page (all of them on the hub, the other three on a service page). */
export function OtherServices({ current, heading = 'Other services.', index = '05' }: Props) {
  const list = servicePages.filter((s) => s.slug !== current)
  return (
    <section aria-labelledby="more-title" className="py-20 sm:py-28">
      <div className="shell">
        <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
          <span className="inline-block h-px w-8 bg-current" aria-hidden />
          {index} / Services
        </p>
        <h2 id="more-title" className="title-xl mb-14" data-reveal>
          {heading}
        </h2>
        <ul className={`grid gap-3 sm:grid-cols-2 ${list.length > 3 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {list.map((s) => (
            <li key={s.slug} data-reveal>
              <article data-draw className="svc-card group relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] bg-paper-2 p-7 text-ink transition-transform duration-700 ease-[var(--ease-out-expo)] focus-within:ring-2 focus-within:ring-ink hover:-translate-y-2">
                <span className="svc-flood absolute inset-0 bg-night" aria-hidden />
                <h3 className="svc-title relative z-10 max-w-[13ch] text-2xl leading-[1.05] tracking-[-0.035em]">
                  <Link href={serviceHref(s)} className="outline-none after:absolute after:inset-0 after:z-20">
                    {s.name}
                  </Link>
                </h3>
                <div className="svc-symbol drift pointer-events-none absolute -bottom-8 -right-10 size-64 opacity-[0.12]" aria-hidden>
                  {symbols[s.key]}
                </div>
                <div className="svc-art pointer-events-none relative z-10 my-auto px-2 py-6">{serviceArt[s.key]}</div>
                <p className="svc-text relative z-10 flex items-center justify-between gap-3 text-sm text-ink-2">
                  <span className="line-clamp-2">{s.h1}</span>
                  <ArrowRight size={16} className="shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
