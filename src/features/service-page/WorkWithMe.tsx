import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { profile } from '@/content/profile'
import { shownProjects } from '@/content/projects'
import type { RequestCard } from '@/content/services/types'
import { Odometer } from '@/features/hero/Odometer'
import { ArrowRight, Check } from '@/shared/ui/icons'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
const POINTS = [
  'One developer from design to deployment, so nothing gets lost between handovers.',
  'Weekly preview links and plain-language updates in one shared channel.',
  'Clean, documented code you own, with tests and monitoring from day one.',
]
const TRACK = ['Scope', 'Build', 'Launch'] as const

/** "Why work with me": a large, uncovered portrait with two small chips, and the project tracker beside it. */
export function WorkWithMe({ request }: { request: RequestCard }) {
  return (
    <section aria-labelledby="wwm-title" className="overflow-hidden py-24 sm:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="lg:order-2">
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
          <div data-observe className="wwm mt-12 max-w-md border-t border-line pt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Every project, the same rhythm</p>
            <div className="relative mt-5 flex items-center justify-between" aria-hidden>
              <span className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-line" />
              <span className="wwm-track absolute left-3 top-1/2 h-px w-[calc(50%-0.75rem)] -translate-y-1/2 bg-ink" />
              <span className="relative grid size-6 place-items-center rounded-full bg-ink text-paper">
                <Check size={12} />
              </span>
              <span className="track-dot relative size-6 rounded-full border-2 border-ink bg-paper">
                <span className="absolute inset-1 rounded-full bg-ink" />
              </span>
              <span className="relative size-6 rounded-full border-2 border-line bg-paper" />
            </div>
            <ol className="mt-2 flex justify-between font-mono text-xs text-muted">
              {TRACK.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
        </div>

        <div data-observe className="wwm relative mx-auto w-full max-w-[30rem] pb-8 lg:order-1">
          <span className="wwm-block absolute inset-0 bottom-8 translate-x-4 translate-y-4 rounded-[2rem] border border-ink" aria-hidden />
          <div data-mask className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper-3">
            <div className="mask-inner relative size-full">
              <Image src={profile.avatar.src} alt={`${profile.name}, ${profile.role}`} fill sizes="(min-width: 1024px) 30rem, 90vw" className="object-cover object-[50%_30%]" />
            </div>
          </div>

          <div className="wwm-card absolute -bottom-0 left-4 sm:-left-6" style={d(500)}>
            <Link href="/#contact" className="float flex items-center gap-3 rounded-full bg-paper py-2 pl-2 pr-4 ring-1 ring-line shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-0.5">
              <span className="grid size-9 place-items-center rounded-full bg-ink text-paper">
                <ArrowRight size={15} />
              </span>
              <span className="leading-tight">
                <span className="block text-[0.7rem] text-muted">New request · {request.meta}</span>
                <span className="block text-sm font-semibold">{request.title}</span>
              </span>
            </Link>
          </div>

          <div className="wwm-card absolute bottom-12 right-4 sm:-right-6" style={d(750)}>
            <div className="float rounded-2xl bg-ink px-4 py-3 text-paper shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)]" style={{ '--fd': '-2s' } as CSSProperties}>
              <p className="text-3xl font-semibold leading-none tracking-[-0.04em]">
                <Odometer value={shownProjects.length} />
              </p>
              <p className="mt-1 text-xs text-night-muted">live sites</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
