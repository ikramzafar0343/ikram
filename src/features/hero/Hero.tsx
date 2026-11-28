import type { CSSProperties } from 'react'
import { profile } from '@/content/profile'
import { shownProjects } from '@/content/projects'
import { SplitChars } from '@/shared/ui/SplitChars'
import { Swap } from '@/shared/ui/Swap'
import { ArrowRight } from '@/shared/ui/icons'
import { HeroPortrait } from './HeroPortrait'
import { ConsoleButton } from '@/shared/ui/ConsoleButton'
import { Odometer } from './Odometer'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  const stats = [
    { value: shownProjects.length, suffix: '', label: 'Live sites shipped' },
    { value: 2, suffix: '+', label: 'Years in production' },
    { value: 2, suffix: '', label: 'Current roles' },
  ]
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24">
      <div className="shell grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-8">
        <div>
          <p className="eyebrow after-intro flex items-center gap-3" style={d(200)}>
            <span className="dot-live text-ink" aria-hidden />
            {profile.role} — {profile.location}
          </p>
          <h1 id="hero-title" className="letters-load display-hero mt-7 whitespace-nowrap lg:whitespace-normal">
            <SplitChars text="Ikram" className="lg:block" />{' '}
            <SplitChars text="Zafar." offset={5} className="text-muted lg:block" />
          </h1>
          <p className="after-intro mt-8 max-w-[30rem] text-lg leading-relaxed text-ink-2 sm:text-xl" style={d(900)}>
            {profile.pitch}
          </p>
          <div className="after-intro mt-9 flex flex-wrap items-center gap-3" style={d(1050)}>
            <a href="#work" className="btn btn-ink">
              <Swap>See the work</Swap> <ArrowRight size={16} className="btn-icon" />
            </a>
            <a href="#contact" className="btn btn-line">
              <Swap>Start a project</Swap>
            </a>
            <ConsoleButton />
          </div>
          <dl className="after-intro mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6" style={d(1250)}>
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
                <dd className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                  <Odometer value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <HeroPortrait />
      </div>
    </section>
  )
}
