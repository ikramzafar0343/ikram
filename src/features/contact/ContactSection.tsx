import { profile } from '@/content/profile'
import { BrandMark } from '@/shared/ui/BrandMark'
import { SplitWords } from '@/shared/ui/SplitWords'
import { Swap } from '@/shared/ui/Swap'
import { ArrowUpRight } from '@/shared/ui/icons'
import { ContactForm } from './ContactForm'
import { PaperPlane } from './PaperPlane'

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-24 sm:py-32">
      <div className="shell">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
              <span className="inline-block h-px w-8 bg-current" aria-hidden />
              06 / Contact
            </p>
            <h2 id="contact-title" className="words-view display max-w-[11ch]">
              <SplitWords text="Let's build something good." />
            </h2>
          </div>
          <PaperPlane />
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="space-y-8" data-reveal="blur">
            <p className="max-w-sm text-lg text-ink-2">A few lines about your project are enough. I reply within a day.</p>
            <a href={`mailto:${profile.email}`} className="block break-all text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold tracking-[-0.02em]">
              <Swap>{profile.email}</Swap>
            </a>
            <a href={profile.phoneHref} className="block text-xl font-semibold tracking-[-0.02em]">
              <Swap>{profile.phoneDisplay}</Swap>
            </a>
            <ul className="flex flex-wrap gap-2 border-t border-line pt-8">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-line pl-3 pr-4 font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <BrandMark name={s.icon} size={18} />
                    {s.label}
                    <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
