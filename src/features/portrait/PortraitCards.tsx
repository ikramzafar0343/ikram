import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { profile } from '@/content/profile'
import { shownProjects } from '@/content/projects'
import { Odometer } from '@/features/hero/Odometer'
import { ArrowRight, Check } from '@/shared/ui/icons'

export type PortraitCardsProps = {
  request: { title: string; meta: string }
  next: { name: string; href: string; label?: string }
  className?: string
}

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

function Glyph({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[45%]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={path} />
    </svg>
  )
}

/**
 * Cut-out portrait standing in front of a frame (head breaking out of the top), a black stepped block
 * behind, and four cards around the edges, kept clear of the face. Used on the home and service pages.
 */
export function PortraitCards({ request, next, className }: PortraitCardsProps) {
  return (
    <div data-observe className={`wwm relative mx-auto aspect-[4/5] w-full max-w-[36rem] text-[clamp(0.62rem,2.6vw,0.95rem)] lg:text-[0.95rem] ${className ?? ''}`}>
      {/* Stepped black block behind the frame */}
      <span className="wwm-block absolute bottom-[16%] right-[6%] h-[34%] w-[16%] rounded-[1.4em] bg-ink" aria-hidden />
      <span className="wwm-block absolute bottom-[16%] right-[10%] top-[56%] w-[24%] rounded-[1.4em] bg-ink" aria-hidden />

      {/* Frame + cut-out portrait (head breaks out above the frame) */}
      <div data-mask className="absolute bottom-[14%] left-[20%] right-[20%] top-[28%] overflow-hidden rounded-[1.6em] bg-[linear-gradient(165deg,#dcdcd9_0%,#c4c4c0_100%)]">
        <div className="mask-inner size-full" />
      </div>
      <div className="wwm-person absolute bottom-[14%] left-1/2 h-[79%] w-[68%] -translate-x-1/2">
        <Image src="/images/ikram-cutout.webp" alt={`${profile.name}, ${profile.role}`} fill sizes="(min-width: 1024px) 26rem, 70vw" className="object-contain object-bottom" />
      </div>

      {/* Top left: new request */}
      <div className="wwm-card absolute left-0 top-[16%] w-[36%]" style={d(300)}>
        <div className="float rounded-[1.6em] bg-paper p-[1.1em] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.5)] ring-1 ring-line">
          <span className="grid size-[2.6em] place-items-center rounded-full bg-paper-2">
            <Glyph path="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0" />
          </span>
          <p className="mt-[0.8em] text-muted">New request</p>
          <p className="text-[1.3em] font-semibold leading-tight tracking-[-0.03em]">{request.title}</p>
          <div className="mt-[0.5em] flex items-end justify-between gap-2">
            <p className="text-ink-2">{request.meta}</p>
            <Link href="/#contact" className="grid size-[2.4em] shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-110" aria-label="Start a similar project">
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      {/* Top right: project update */}
      <div className="wwm-card absolute right-0 top-[34%] w-[38%]" style={d(500)}>
        <div className="float rounded-[1.6em] bg-paper-2 p-[1.1em] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)] ring-1 ring-line" style={{ '--fd': '-2s' } as CSSProperties}>
          <p className="text-muted">Project update</p>
          <p className="text-[1.3em] font-semibold leading-tight tracking-[-0.03em]">One step closer</p>
          <div className="relative mt-[1em] flex items-center justify-between" aria-hidden>
            <span className="absolute inset-x-[0.8em] top-1/2 h-px -translate-y-1/2 bg-line" />
            <span className="wwm-track absolute left-[0.8em] top-1/2 h-px w-[calc(50%-0.8em)] -translate-y-1/2 bg-ink" />
            <span className="relative grid size-[1.7em] place-items-center rounded-full bg-ink text-paper">
              <Check size={11} />
            </span>
            <span className="track-dot relative size-[1.7em] rounded-full border-2 border-ink bg-paper-2">
              <span className="absolute inset-[0.25em] rounded-full bg-ink" />
            </span>
            <span className="relative size-[1.7em] rounded-full border-2 border-line bg-paper-2" />
          </div>
          <div className="mt-[0.4em] flex justify-between font-mono text-[0.75em] text-muted">
            <span>Scope</span>
            <span>Build</span>
            <span>Launch</span>
          </div>
        </div>
      </div>

      {/* Bottom left: next up */}
      <div className="wwm-card absolute bottom-[6%] left-0 w-[54%]" style={d(700)}>
        <Link
          href={next.href}
          className="float flex items-center gap-[0.8em] rounded-[1.6em] bg-ink p-[1em] text-paper shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-1"
          style={{ '--fd': '-3.5s' } as CSSProperties}
        >
          <span className="grid size-[2.8em] shrink-0 place-items-center rounded-full bg-paper text-ink">
            <Glyph path="M7 4h10v16l-5-3.5L7 20z" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-night-muted">{next.label ?? 'Next up'}</span>
            <span className="block truncate text-[1.25em] font-semibold tracking-[-0.02em]">{next.name}</span>
          </span>
          <span className="grid size-[2.2em] shrink-0 place-items-center rounded-full bg-paper text-ink">
            <ArrowRight size={14} />
          </span>
        </Link>
      </div>

      {/* Bottom right: live sites */}
      <div className="wwm-card absolute bottom-[3%] right-[8%] w-[27%]" style={d(900)}>
        <div className="float rounded-[1.6em] bg-paper p-[1.1em] shadow-[0_24px_50px_-28px_rgba(0,0,0,0.5)] ring-1 ring-line" style={{ '--fd': '-1s' } as CSSProperties}>
          <p className="leading-tight text-ink-2">Live sites shipped</p>
          <p className="mt-[0.3em] text-[2.6em] font-semibold leading-none tracking-[-0.05em]">
            <Odometer value={shownProjects.length} />
          </p>
        </div>
      </div>
    </div>
  )
}
