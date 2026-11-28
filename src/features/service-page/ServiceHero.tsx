import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { SplitWords } from '@/shared/ui/SplitWords'
import { Swap } from '@/shared/ui/Swap'
import { ArrowRight } from '@/shared/ui/icons'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { Ribbon } from './Ribbon'

type Props = { crumbs: readonly Crumb[]; eyebrow: string; title: string; answer: string; art?: ReactNode; pill?: ReactNode }

/**
 * Page opener: breadcrumb, masked H1 (with an optional animated icon pill after the first word) and
 * the answer-first summary. The summary carries id="summary" so speakable markup can point at it.
 */
export function ServiceHero({ crumbs, eyebrow, title, answer, art, pill }: Props) {
  const [first = '', ...rest] = title.split(' ')
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
      {art ? null : <Ribbon variant="wave" mode="load" className="absolute -right-24 top-24 w-[34rem] opacity-90 max-md:hidden" width={30} />}
      <div className={`shell relative grid items-center gap-14 ${art ? 'lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]' : ''}`}>
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow after-intro mt-10 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-current" aria-hidden />
            {eyebrow}
          </p>
          <h1 id="page-title" className="words-view title-xl mt-6 max-w-[16ch]">
            <SplitWords text={first} />{' '}
            {pill ? (
              <span className="h-pill" data-draw aria-hidden>
                {pill}
              </span>
            ) : null}{' '}
            <SplitWords text={rest.join(' ')} offset={1} />
          </h1>
          <p id="summary" className="after-intro mt-8 max-w-[38rem] text-lg leading-relaxed text-ink-2 sm:text-xl" style={{ '--d': '500ms' } as CSSProperties}>
            {answer}
          </p>
          <div className="after-intro mt-9 flex flex-wrap gap-3" style={{ '--d': '700ms' } as CSSProperties}>
            <Link href="/#contact" className="btn btn-ink">
              <Swap>Start a project</Swap> <ArrowRight size={16} className="btn-icon" />
            </Link>
            <a href="#faq" className="btn btn-line">
              <Swap>Read the FAQ</Swap>
            </a>
          </div>
        </div>
        {art}
      </div>
    </section>
  )
}
