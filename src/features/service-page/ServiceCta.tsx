import Link from 'next/link'
import { profile } from '@/content/profile'
import { Swap } from '@/shared/ui/Swap'
import { ArrowRight } from '@/shared/ui/icons'
import { Ribbon } from './Ribbon'

/** Closing call to action that hands off to the contact form on the home page. */
export function ServiceCta({ line }: { line: string }) {
  return (
    <section aria-labelledby="cta-title" className="shell pb-24 sm:pb-32">
      <div className="on-night relative overflow-hidden rounded-[2rem] bg-night px-7 py-16 text-paper sm:px-14 sm:py-24" data-reveal>
        <Ribbon variant="wave" tone="paper" width={30} className="absolute -right-10 w-[18rem] opacity-90 max-sm:-bottom-32 sm:-bottom-16 sm:w-[34rem]" />
        <h2 id="cta-title" className="title-xl relative max-w-[14ch]">
          {line}
        </h2>
        <p className="relative mt-6 max-w-lg text-lg leading-relaxed text-night-muted">
          Tell me what you are building. {profile.name} replies with next steps and a clear quote.
        </p>
        <div className="relative mt-10 flex flex-wrap gap-3">
          <Link href="/#contact" className="btn btn-paper">
            <Swap>Start a project</Swap> <ArrowRight size={16} className="btn-icon" />
          </Link>
          <Link href="/#work" className="btn btn-line">
            <Swap>See all work</Swap>
          </Link>
        </div>
      </div>
    </section>
  )
}
