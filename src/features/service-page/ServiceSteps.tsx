import type { CSSProperties } from 'react'
import type { Step } from '@/content/services/types'
import { TechIcon } from '@/shared/ui/TechIcon'

/** How the engagement runs, plus the stack it is built on. Dark band to break the page rhythm. */
export function ServiceSteps({ steps, stack }: { steps: readonly Step[]; stack: readonly string[] }) {
  return (
    <section aria-labelledby="steps-title" className="on-night bg-night py-24 text-paper sm:py-32">
      <div className="shell">
        <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
          <span className="inline-block h-px w-8 bg-current" aria-hidden />
          02 / How it works
        </p>
        <h2 id="steps-title" className="title-xl max-w-[14ch]" data-reveal>
          From first call to launch.
        </h2>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-night-3 pt-6" data-reveal style={{ '--d': `${i * 110}ms` } as CSSProperties}>
              <span className="font-mono text-xs text-night-muted">Step 0{i + 1}</span>
              <h3 className="mt-4 text-2xl tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-night-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-20 flex flex-col gap-5 border-t border-night-3 pt-8 md:flex-row md:items-center md:justify-between" data-reveal>
          <h3 className="font-mono text-xs uppercase tracking-wider text-night-muted">Built with</h3>
          <ul className="flex flex-wrap gap-2">
            {stack.map((t) => (
              <li key={t} className="chip">
                <TechIcon name={t} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
