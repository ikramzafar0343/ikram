import Image from 'next/image'
import type { CSSProperties } from 'react'
import { host, SHOT_VIEW, SHOT_WIDTH, type Project } from '@/content/projects'

type Props = { project: Project; large?: boolean }

/**
 * Browser frame showing the site's first screen. Hovering (or focusing / tapping) it scrolls the
 * full-length capture through the frame; leaving glides back to the top. Pure CSS (see .shot-* in effects.css).
 */
export function Devices({ project, large }: Props) {
  const extra = project.shotHeight - SHOT_VIEW
  const scrolls = extra > 0
  const style = {
    '--shift': `${(-extra / project.shotHeight) * 100}%`,
    '--dur': `${Math.max(2.5, extra / 230).toFixed(1)}s`,
  } as CSSProperties

  return (
    <div data-mask className="overflow-hidden rounded-2xl bg-night-2 p-1.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)] sm:rounded-[1.4rem] sm:p-2">
      <div className="flex items-center gap-1.5 px-2.5 pb-2 pt-1 sm:px-3" aria-hidden>
        <span className="size-2 rounded-full bg-night-3" />
        <span className="size-2 rounded-full bg-night-3" />
        <span className="size-2 rounded-full bg-night-3" />
        <span className="mx-auto max-w-[60%] truncate rounded-full bg-night-3 px-3 py-0.5 font-mono text-[0.6rem] text-night-muted">{host(project.url)}</span>
        {scrolls ? <span className="font-mono text-[0.55rem] uppercase tracking-wider text-night-muted">hover ↓</span> : null}
      </div>
      <div
        className="shot-frame relative overflow-hidden rounded-lg sm:rounded-xl"
        style={{ aspectRatio: `${SHOT_WIDTH} / ${SHOT_VIEW}` }}
        tabIndex={scrolls ? 0 : undefined}
        role={scrolls ? 'img' : undefined}
        aria-label={scrolls ? `${project.name} homepage — hover or focus to scroll` : undefined}
      >
        <div className="mask-inner absolute inset-x-0 top-0">
          <Image
            src={`/projects/${project.slug}-full.webp`}
            alt={scrolls ? '' : `${project.name} homepage`}
            width={SHOT_WIDTH}
            height={project.shotHeight}
            loading="lazy"
            sizes={large ? '(min-width: 1024px) 760px, 92vw' : '(min-width: 1024px) 560px, 92vw'}
            className="shot-img block w-full"
            style={style}
          />
        </div>
      </div>
    </div>
  )
}
