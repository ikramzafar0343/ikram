import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { services, type ServiceKey } from '@/content/career'
import { serviceHref, servicePages } from '@/content/services'
import { SectionHead } from '@/shared/ui/SectionHead'
import { AiArt, CommerceArt, HostingArt } from './illustrations'
import { FeaturedIllustration, symbols } from './symbols'

// Light skins for the three cards that flood to black on hover (the first card is always dark).
const skins = ['bg-paper-2', 'bg-paper ring-1 ring-inset ring-line', 'bg-paper-3'] as const
const art: Record<Exclude<ServiceKey, 'web'>, ReactNode> = { commerce: <CommerceArt />, hosting: <HostingArt />, ai: <AiArt /> }

const pageHref = (key: ServiceKey) => {
  const page = servicePages.find((p) => p.key === key)
  return page ? serviceHref(page) : '/services/'
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-24 sm:py-32">
      <SectionHead index="02" label="Services" id="services-title" title="What I build." aside={<p>Four things, done properly. <Link href="/services/" className="underline underline-offset-4 hover:text-ink">All services</Link></p>} />
      <ul className="shell grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const featured = s.key === 'web'
          return (
            <li key={s.key} data-reveal style={{ '--d': `${i * 90}ms` } as CSSProperties}>
              <article
                data-draw
                className={`svc-card group relative flex h-full min-h-[24rem] flex-col overflow-hidden rounded-[1.75rem] p-6 outline-none transition-transform duration-700 ease-[var(--ease-out-expo)] hover:-translate-y-2 focus-within:ring-2 focus-within:ring-ink sm:min-h-[27rem] sm:p-7 ${
                  featured ? 'on-night bg-night text-paper' : `text-ink ${skins[(i - 1) % skins.length]}`
                }`}
              >
                {featured ? null : <span className="svc-flood absolute inset-0 bg-night" aria-hidden />}
                <h3 className={`relative z-10 max-w-[12ch] text-2xl leading-[1.05] tracking-[-0.035em] ${featured ? '' : 'svc-title'}`}>
                  <Link href={pageHref(s.key)} className="outline-none after:absolute after:inset-0 after:z-20">
                    {s.title}
                  </Link>
                </h3>

                {featured ? (
                  <div className="relative z-10 my-auto px-2 py-6">
                    <FeaturedIllustration />
                  </div>
                ) : (
                  <>
                    <div className="svc-symbol drift pointer-events-none absolute -bottom-8 -right-10 size-64 opacity-[0.12]">{symbols[s.key]}</div>
                    <div className="svc-art pointer-events-none relative z-10 my-auto px-2 py-6">{art[s.key]}</div>
                  </>
                )}

                <div className="relative z-10 mt-auto flex items-end justify-between gap-4">
                  <p className={`max-w-[22ch] text-sm leading-relaxed ${featured ? 'text-night-muted' : 'svc-text text-ink-2'}`}>{s.text}</p>
                  <span className={`font-mono text-xs opacity-60 ${featured ? '' : 'svc-title'}`}>0{i + 1}</span>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
