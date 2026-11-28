import type { ReactNode } from 'react'
import { SplitWords } from './SplitWords'

type Props = { index: string; label: string; title: string; id: string; aside?: ReactNode; className?: string }

/** Numbered section heading: masked word reveal on scroll plus an optional short note on the right. */
export function SectionHead({ index, label, title, id, aside, className }: Props) {
  return (
    <div className={`shell mb-14 flex flex-col gap-6 sm:mb-20 md:flex-row md:items-end md:justify-between ${className ?? ''}`}>
      <div>
        <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
          <span className="inline-block h-px w-8 bg-current" aria-hidden />
          {index} / {label}
        </p>
        <h2 id={id} className="words-view title-xl max-w-[13ch]">
          <SplitWords text={title} />
        </h2>
      </div>
      {aside ? (
        <div data-reveal="blur" className="section-aside max-w-xs md:pb-3">
          {aside}
        </div>
      ) : null}
    </div>
  )
}
