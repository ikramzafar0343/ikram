import type { CSSProperties } from 'react'
import { roles } from '@/content/career'
import { profile } from '@/content/profile'
import { FillText } from '@/shared/ui/FillText'
import { SectionHead } from '@/shared/ui/SectionHead'
import { Swap } from '@/shared/ui/Swap'
import { Download } from '@/shared/ui/icons'

export function Experience() {
  const current = roles.filter((r) => r.current)
  const past = roles.filter((r) => !r.current)
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 sm:py-32">
      <div className="shell mb-24 sm:mb-32">
        <FillText className="text-[clamp(2.6rem,8.5vw,8rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
          Less noise.
          <br />
          More shipped.
        </FillText>
      </div>

      <SectionHead index="05" label="Experience" id="experience-title" title="Where I work." aside={<p>Two current roles, one stack, end to end.</p>} />

      <div className="shell grid gap-3 md:grid-cols-2">
        {current.map((r, i) => (
          <article
            key={r.company}
            data-reveal
            style={{ '--d': `${i * 100}ms` } as CSSProperties}
            className={`flex min-h-[19rem] flex-col rounded-[1.75rem] p-7 sm:p-9 ${i === 0 ? 'on-night bg-night text-paper' : 'bg-paper-2'}`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="chip">
                <span className="dot-live" aria-hidden /> Now
              </span>
              <span className="font-mono text-xs opacity-60">{r.period}</span>
            </div>
            <h3 className="mt-auto pt-10 text-[clamp(2rem,3.6vw,3.25rem)]">{r.company}</h3>
            <p className={`mt-1 text-lg ${i === 0 ? 'text-night-muted' : 'text-muted'}`}>{r.role}</p>
            <ul className={`mt-6 space-y-2 text-sm ${i === 0 ? 'text-paper/80' : 'text-ink-2'}`}>
              {r.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-[0.55em] h-px w-3 shrink-0 bg-current opacity-60" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="shell mt-14">
        <ol className="border-t border-line">
          {past.map((r) => (
            <li key={r.company} data-reveal className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-6 sm:grid-cols-[14rem_1fr_auto]">
              <span className="font-mono text-xs text-muted sm:order-none">{r.period}</span>
              <span className="col-span-2 row-start-2 text-2xl font-semibold tracking-[-0.03em] sm:col-span-1 sm:row-start-auto">{r.company}</span>
              <span className="text-right text-sm text-muted sm:text-base">{r.role}</span>
            </li>
          ))}
        </ol>
        <a href={profile.cv} download className="btn btn-line mt-10" data-reveal>
          <Download size={16} /> <Swap>Download full CV</Swap>
        </a>
      </div>
    </section>
  )
}
