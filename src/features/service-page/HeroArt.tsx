import type { CSSProperties, ReactNode } from 'react'
import type { HeroCards } from '@/content/services/types'
import { Check } from '@/shared/ui/icons'
import { Ribbon } from './Ribbon'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

/** Tilted illustration panel with floating UI cards and a ribbon looping behind it. */
export function HeroArt({ art, cards }: { art: ReactNode; cards: HeroCards }) {
  return (
    <div className="relative mx-auto w-full max-w-[30rem] px-6 py-10 sm:px-0 sm:py-14" aria-hidden>
      <Ribbon variant="loop" mode="load" className="absolute -right-[38%] top-[6%] z-0 w-[150%] sm:-right-[45%]" width={30} />

      <div data-draw data-reveal className="on-night relative z-10 rotate-[4deg] rounded-[2rem] bg-night p-10 text-paper shadow-[0_50px_90px_-40px_rgba(0,0,0,0.6)] sm:p-14">
        {art}
      </div>

      {/* Status card */}
      <div className="hero-card after-intro absolute -top-1 right-0 z-20 w-52 sm:-right-6" style={d(900)}>
        <div className="float rounded-2xl bg-paper p-4 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] ring-1 ring-line">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className="grid size-5 place-items-center rounded-full bg-ink text-paper">
              <Check size={11} />
            </span>
            {cards.status}
          </p>
          <p className="mt-1.5 font-mono text-[0.65rem] text-muted">{cards.meta}</p>
        </div>
      </div>

      {/* Stat card */}
      <div className="hero-card after-intro absolute left-0 top-[38%] z-20 sm:-left-10" style={d(1150)}>
        <div className="float rounded-2xl bg-paper px-4 py-3 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.45)] ring-1 ring-line" style={{ '--fd': '-1.8s' } as CSSProperties}>
          <p className="font-mono text-[0.6rem] uppercase tracking-wider text-muted">{cards.statLabel}</p>
          <p className="mt-0.5 text-2xl font-semibold tracking-[-0.04em]">{cards.statValue}</p>
        </div>
      </div>

      {/* Progress tracker card */}
      <div className="hero-card after-intro absolute -bottom-2 right-4 z-20 w-64 sm:right-0" style={d(1400)}>
        <div className="float rounded-2xl bg-ink p-4 text-paper shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)]" style={{ '--fd': '-3s' } as CSSProperties}>
          <div className="relative flex items-center justify-between px-1">
            <span className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-night-3" />
            <span className="track-fill absolute left-4 top-1/2 h-px w-[calc(50%-1rem)] -translate-y-1/2 bg-paper" />
            <span className="relative grid size-6 place-items-center rounded-full bg-paper text-ink">
              <Check size={12} />
            </span>
            <span className="track-dot relative size-6 rounded-full border-2 border-paper bg-ink">
              <span className="absolute inset-1.5 rounded-full bg-paper" />
            </span>
            <span className="relative size-6 rounded-full border-2 border-night-3 bg-ink" />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[0.6rem] text-night-muted">
            {cards.track.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
