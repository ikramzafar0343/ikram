import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { profile } from '@/content/profile'
import { shownProjects } from '@/content/projects'
import type { RequestCard } from '@/content/services/types'
import { Odometer } from '@/features/hero/Odometer'
import { ArrowRight, Check } from '@/shared/ui/icons'

type Props = { request: RequestCard; next: { name: string; href: string } }

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
const bell = 'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0'
const mark = 'M7 4h10v16l-5-3.5L7 20z'

function Glyph({ d: path }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={path} />
    </svg>
  )
}

/** "Why work with me": portrait in a masked frame with floating, service-specific cards around it. */
export function WorkWithMe({ request, next }: Props) {
  const points = ['One developer from design to deployment, so nothing gets lost between handovers.', 'Weekly preview links and plain-language updates in one shared channel.', 'Clean, documented code you own, with tests and monitoring from day one.']
  return (
    <section aria-labelledby="wwm-title" className="overflow-hidden py-24 sm:py-32">
      <div className="shell grid items-center gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
            <span className="inline-block h-px w-8 bg-current" aria-hidden />
            Working together
          </p>
          <h2 id="wwm-title" className="title-xl max-w-[12ch]" data-reveal>
            Why work with me.
          </h2>
          <ul className="mt-10 space-y-5">
            {points.map((t, i) => (
              <li key={t} className="flex gap-4 text-lg leading-relaxed text-ink-2" data-reveal style={d(i * 100)}>
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-ink text-paper" aria-hidden>
                  <Check size={13} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div data-observe className="wwm relative mx-auto aspect-[4/5] w-full max-w-[34rem]">
          <span className="wwm-block absolute bottom-[10%] right-0 h-[46%] w-[18%] rounded-[1.75rem] bg-ink" aria-hidden />
          <span className="wwm-block absolute bottom-[10%] right-[6%] h-[22%] w-[30%] rounded-[1.75rem] bg-ink" aria-hidden />
          <div data-mask className="absolute inset-x-[8%] bottom-[16%] top-[22%] overflow-hidden rounded-[1.75rem] bg-paper-3 sm:inset-x-[12%] sm:top-[18%]">
            <div className="mask-inner relative size-full">
              <Image src={profile.avatar.src} alt={`${profile.name}, ${profile.role}`} fill sizes="(min-width: 1024px) 28rem, 76vw" className="object-cover" />
            </div>
          </div>

          <div className="wwm-card absolute left-0 top-[4%] w-[58%] min-w-[11rem] sm:top-[6%] sm:w-[52%]" style={d(250)}>
            <div className="float rounded-[1.5rem] bg-paper p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ring-1 ring-line">
              <span className="grid size-11 place-items-center rounded-full bg-paper-2">
                <Glyph d={bell} />
              </span>
              <p className="mt-3 text-sm text-muted">New request</p>
              <p className="text-xl font-semibold leading-tight tracking-[-0.03em]">{request.title}</p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <p className="text-sm text-ink-2">{request.meta}</p>
                <Link href="/#contact" className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-110" aria-label="Start a similar project">
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="wwm-card absolute right-0 top-[12%] w-[50%] min-w-[12rem] max-sm:hidden" style={d(450)}>
            <div className="float rounded-[1.5rem] bg-paper-2 p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ring-1 ring-line" style={{ '--fd': '-2s' } as CSSProperties}>
              <p className="text-sm text-muted">Project update</p>
              <p className="text-xl font-semibold leading-tight tracking-[-0.03em]">One step closer</p>
              <div className="relative mt-4 flex items-center justify-between">
                <span className="absolute inset-x-3 top-1/2 h-px -translate-y-1/2 bg-line" />
                <span className="wwm-track absolute left-3 top-1/2 h-px w-[calc(50%-0.75rem)] -translate-y-1/2 bg-ink" />
                <span className="relative grid size-6 place-items-center rounded-full bg-ink text-paper">
                  <Check size={12} />
                </span>
                <span className="track-dot relative size-6 rounded-full border-2 border-ink bg-paper-2">
                  <span className="absolute inset-1 rounded-full bg-ink" />
                </span>
                <span className="relative size-6 rounded-full border-2 border-line bg-paper-2" />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[0.6rem] text-muted">
                <span>Scope</span>
                <span>Build</span>
                <span>Launch</span>
              </div>
            </div>
          </div>

          <div className="wwm-card absolute bottom-[3%] left-0 w-[72%] min-w-[12rem] sm:w-[62%]" style={d(650)}>
            <Link href={next.href} className="float flex items-center gap-3.5 rounded-[1.5rem] bg-ink p-4 text-paper shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-1 sm:p-5" style={{ '--fd': '-3.5s' } as CSSProperties}>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-paper text-ink">
                <Glyph d={mark} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-night-muted">Next up</span>
                <span className="block truncate text-lg font-semibold tracking-[-0.02em]">{next.name}</span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper text-ink">
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>

          <div className="wwm-card absolute bottom-[14%] right-[2%] w-[32%] min-w-[8.5rem]" style={d(850)}>
            <div className="float rounded-[1.5rem] bg-paper p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] ring-1 ring-line" style={{ '--fd': '-1s' } as CSSProperties}>
              <p className="text-sm leading-tight text-ink-2">Live sites shipped</p>
              <p className="mt-2 text-5xl font-semibold tracking-[-0.05em]">
                <Odometer value={shownProjects.length} suffix="" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
