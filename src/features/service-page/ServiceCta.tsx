import Link from 'next/link'
import { profile } from '@/content/profile'
import { Swap } from '@/shared/ui/Swap'
import { ArrowRight } from '@/shared/ui/icons'

/** Closing call to action that hands off to the contact form on the home page. */
export function ServiceCta({ line }: { line: string }) {
  return (
    <section aria-labelledby="cta-title" className="shell pb-24 sm:pb-32">
      <div className="on-night relative overflow-hidden rounded-[2rem] bg-night px-7 py-16 text-paper sm:px-14 sm:py-24" data-reveal>
        <h2 id="cta-title" className="title-xl max-w-[14ch]">
          {line}
        </h2>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-night-muted">
          Tell me what you are building. {profile.name} replies with next steps and a clear quote.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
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
