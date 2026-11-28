import type { CSSProperties, ReactNode } from 'react'
import type { Story } from '@/content/services/types'
import { TechIcon } from '@/shared/ui/TechIcon'

const at = (s: number) => ({ '--at': `${s}s` }) as CSSProperties

function Window({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-night-line bg-night-2 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ${className ?? ''}`}>
      <div className="relative flex items-center gap-1.5 border-b border-night-line px-4 py-3" aria-hidden>
        <span className="size-2.5 rounded-full bg-night-3" />
        <span className="size-2.5 rounded-full bg-night-3" />
        <span className="size-2.5 rounded-full bg-night-3" />
        <span className="absolute inset-x-0 text-center font-mono text-xs text-night-muted">{title}</span>
      </div>
      {children}
    </div>
  )
}

/** "Request to build": a client message in a project chat becomes scoped terminal work, played once on scroll. */
export function StoryWindows({ story, stack }: { story: Story; stack: readonly string[] }) {
  return (
    <section aria-labelledby="story-title" className="on-night overflow-hidden bg-night py-24 text-paper sm:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div>
          <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
            <span className="inline-block h-px w-8 bg-current" aria-hidden />
            Request to release
          </p>
          <h2 id="story-title" className="title-xl max-w-[13ch]" data-reveal>
            From a message to a shipped feature.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-night-muted" data-reveal>
            Requests arrive in one shared channel. I scope them, confirm the details, build in small tested pieces and share a preview link.
          </p>
          <div className="mt-10" data-reveal>
            <h3 className="font-mono text-xs uppercase tracking-wider text-night-muted">Built with</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stack.map((t) => (
                <li key={t} className="chip">
                  <TechIcon name={t} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-observe className="story relative pb-10 lg:pb-0">
          <Window title={story.channel} className="story-back relative w-[92%] sm:w-[78%]">
            <div className="space-y-5 p-5 text-sm">
              <div className="st flex gap-3" style={at(0.3)}>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-[0.65rem] font-bold text-ink">CL</span>
                <div>
                  <p className="font-semibold">
                    Client <span className="ml-1 font-mono text-[0.65rem] font-normal text-night-muted">just now</span>
                  </p>
                  <p className="mt-1 text-night-muted">{story.ask}</p>
                </div>
              </div>
              <div className="st flex gap-3" style={at(1.5)}>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-night-line text-[0.65rem] font-bold">IZ</span>
                <div>
                  <p className="font-semibold">Ikram</p>
                  <p className="mt-1 text-night-muted">{story.reply}</p>
                  <span className="mt-3 inline-block rounded-lg bg-paper px-3 py-1.5 text-xs font-semibold text-ink">Preview link soon</span>
                </div>
              </div>
            </div>
          </Window>

          <Window title="ikram@build ~ " className="story-front relative z-10 -mt-8 ml-auto w-[94%] font-mono text-[0.78rem] sm:-mt-14 sm:w-[76%]">
            <div className="space-y-3.5 p-5">
              <div className="st rounded-lg border border-night-line p-3.5" style={at(2.6)}>
                <p className="text-night-muted">Question</p>
                <p className="mt-1.5 text-paper">{story.question}</p>
                <ul className="mt-2 space-y-1">
                  {story.options.map(([label, picked], i) => (
                    <li key={label} className={picked ? 'text-paper' : 'text-night-muted'}>
                      [<span className={picked ? 'tick' : ''} style={at(3 + i * 0.35)}>{picked ? 'x' : ' '}</span>] {label}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="st text-night-muted" style={at(4)}>
                <span className="text-paper">⬢</span> Analysed scope <span className="opacity-60">2s</span>
              </p>
              <p className="st text-night-muted" style={at(4.4)}>
                <span className="text-paper">⬢</span> Started {story.tasks.length} tasks
              </p>
              <ul className="space-y-2 pl-4">
                {story.tasks.map(([name, status], i) => (
                  <li key={name} className="st" style={at(4.7 + i * 0.3)}>
                    <span className="task-dot mr-2 inline-block size-2 rounded-full bg-paper" style={at(4.7 + i * 0.3)} />
                    <span className="text-paper">{name}</span> <span className="text-night-muted">· {status}</span>
                  </li>
                ))}
              </ul>
              <p className="st rounded-lg border border-night-line px-3.5 py-2.5 text-night-muted" style={at(5.8)}>
                →{' '}
                <span className="type text-paper" style={{ '--n': story.prompt.length, '--at': '6.1s' } as CSSProperties}>
                  {story.prompt}
                </span>
                <span className="caret" aria-hidden />
              </p>
              <p className="st text-[0.68rem] text-night-muted" style={at(6.2)}>
                / commands · @ files · ! shell
              </p>
            </div>
          </Window>
        </div>
      </div>
    </section>
  )
}
