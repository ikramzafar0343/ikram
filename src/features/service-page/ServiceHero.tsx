import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { SplitWords } from '@/shared/ui/SplitWords'
import { Swap } from '@/shared/ui/Swap'
import { ArrowRight } from '@/shared/ui/icons'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'

type Props = { crumbs: readonly Crumb[]; eyebrow: string; title: string; answer: string; art?: ReactNode; cta?: boolean }

/**
 * Page opener: breadcrumb, masked H1 and the answer-first summary. The summary carries
 * id="summary" so speakable markup and answer engines can quote it directly.
 */
export function ServiceHero({ crumbs, eyebrow, title, answer, art, cta = true }: Props) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
      <div className={`shell grid items-center gap-12 ${art ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]' : ''}`}>
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow after-intro mt-10 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-current" aria-hidden />
            {eyebrow}
          </p>
          <h1 id="page-title" className="words-view title-xl mt-6 max-w-[16ch]">
            <SplitWords text={title} />
          </h1>
          <p id="summary" className="after-intro mt-8 max-w-[38rem] text-lg leading-relaxed text-ink-2 sm:text-xl" style={{ '--d': '500ms' } as CSSProperties}>
            {answer}
          </p>
          {cta ? (
            <div className="after-intro mt-9 flex flex-wrap gap-3" style={{ '--d': '700ms' } as CSSProperties}>
              <Link href="/#contact" className="btn btn-ink">
                <Swap>Start a project</Swap> <ArrowRight size={16} className="btn-icon" />
              </Link>
              <a href="#faq" className="btn btn-line">
                <Swap>Read the FAQ</Swap>
              </a>
            </div>
          ) : null}
        </div>
        {art ? (
          <div data-draw data-reveal className="on-night relative mx-auto w-full max-w-md rounded-[1.75rem] bg-night p-10 text-paper sm:p-14">
            {art}
          </div>
        ) : null}
      </div>
    </section>
  )
}
