import Image from 'next/image'
import type { CSSProperties } from 'react'
import { host, type Project } from '@/content/projects'

type Props = { project: Project; large?: boolean }

/** Desktop browser frame with an overlapping phone, both revealed through an expanding mask. */
export function Devices({ project, large }: Props) {
  const desktop = `/projects/${project.slug}-desktop.webp`
  const mobile = `/projects/${project.slug}-mobile.webp`
  return (
    <div className="relative pb-[6%] pr-[7%]">
      <div data-mask className="overflow-hidden rounded-2xl bg-night-2 p-1.5 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.55)] sm:rounded-[1.4rem] sm:p-2">
        <div className="flex items-center gap-1.5 px-2.5 pb-2 pt-1 sm:px-3" aria-hidden>
          <span className="size-2 rounded-full bg-night-3" />
          <span className="size-2 rounded-full bg-night-3" />
          <span className="size-2 rounded-full bg-night-3" />
          <span className="mx-auto max-w-[60%] truncate rounded-full bg-night-3 px-3 py-0.5 font-mono text-[0.6rem] text-night-muted">{host(project.url)}</span>
        </div>
        <div className="overflow-hidden rounded-lg sm:rounded-xl">
          <Image
            src={desktop}
            alt={`${project.name} — desktop homepage`}
            width={1280}
            height={661}
            loading="lazy"
            sizes={large ? '(min-width: 1024px) 760px, 92vw' : '(min-width: 1024px) 560px, 92vw'}
            className="mask-inner aspect-[1280/661] w-full object-cover object-top transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {project.mobile ? (
        <div
          data-mask
          style={{ '--d': '250ms' } as CSSProperties}
          className="absolute bottom-0 right-0 w-[24%] min-w-[5.5rem] rounded-[1.4rem] bg-ink p-[3px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ring-1 ring-night-line transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 sm:rounded-[1.9rem] sm:p-1"
        >
          <div className="relative overflow-hidden rounded-[1.2rem] sm:rounded-[1.6rem]">
            <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-1/3 -translate-x-1/2 rounded-full bg-ink" aria-hidden />
            <Image
              src={mobile}
              alt={`${project.name} — mobile homepage`}
              width={390}
              height={844}
              loading="lazy"
              sizes="(min-width: 1024px) 180px, 24vw"
              className="mask-inner aspect-[390/844] w-full object-cover object-top"
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
