import Image from 'next/image'
import type { CSSProperties } from 'react'
import { profile } from '@/content/profile'

// One continuous ribbon: enters left, arches over the portrait, loops down in front of it, exits right.
const RIBBON =
  'M -80 470 C 40 430 90 160 300 118 C 470 84 560 250 470 372 C 400 466 220 500 168 400 C 120 306 250 238 392 306 C 500 358 560 500 700 452'

function Ribbon({ front }: { front?: boolean }) {
  return (
    <svg viewBox="0 0 600 600" className="pointer-events-none absolute inset-[-12%] size-[124%] overflow-visible" aria-hidden>
      {front ? (
        <defs>
          <clipPath id="ribbon-front">
            <path d="M 120 360 L 520 340 L 560 600 L 80 600 Z" />
          </clipPath>
        </defs>
      ) : null}
      <g clipPath={front ? 'url(#ribbon-front)' : undefined}>
        <path d={RIBBON} pathLength={1} className="ribbon-path" fill="none" stroke="var(--color-ink)" strokeWidth="30" strokeLinecap="round" />
        <path d={RIBBON} pathLength={1} className="ribbon-tip" fill="none" stroke="#bdbdbd" strokeWidth="30" strokeLinecap="round" />
        <path d={RIBBON} pathLength={1} className="ribbon-path" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="0.004 0.012" />
      </g>
    </svg>
  )
}

/** Monochrome portrait wrapped by an animated ribbon, with a floating "live build" browser card. */
export function HeroPortrait() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <Ribbon />
      <div className="portrait-pop absolute inset-[18%] overflow-hidden rounded-full bg-paper-2 ring-1 ring-line">
        <Image
          src={profile.avatar.src}
          alt={`Portrait of ${profile.name}`}
          width={profile.avatar.width}
          height={profile.avatar.height}
          preload
          sizes="(min-width: 1024px) 300px, 60vw"
          className="size-full object-cover grayscale"
        />
      </div>
      <Ribbon front />

      <div className="after-intro absolute -right-2 top-[6%] w-[46%] sm:right-0" style={{ '--d': '1400ms' } as CSSProperties}>
        <div className="float overflow-hidden rounded-xl bg-paper shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)] ring-1 ring-line">
          <div className="flex items-center gap-1 border-b border-line px-2.5 py-2" aria-hidden>
            <span className="size-1.5 rounded-full bg-paper-3" />
            <span className="size-1.5 rounded-full bg-paper-3" />
            <span className="size-1.5 rounded-full bg-paper-3" />
            <span className="ml-1.5 h-2 flex-1 rounded-full bg-paper-2" />
          </div>
          <div className="space-y-1.5 p-3 font-mono text-[0.55rem] leading-tight sm:text-[0.62rem]" aria-hidden>
            <p className="code-line" style={{ '--w': '78%', '--cd': '0s' } as CSSProperties}>
              <span className="text-muted">const</span> site = <span className="font-semibold">build</span>()
            </p>
            <p className="code-line" style={{ '--w': '64%', '--cd': '0.9s' } as CSSProperties}>
              <span className="text-muted">await</span> ship(site)
            </p>
            <p className="code-line" style={{ '--w': '52%', '--cd': '1.8s' } as CSSProperties}>
              <span className="text-muted">{'//'}</span> ✓ live in 1.2s
            </p>
          </div>
        </div>
      </div>

      <div className="after-intro absolute bottom-[8%] left-0 sm:-left-4" style={{ '--d': '1700ms' } as CSSProperties}>
        <div className="float flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-paper shadow-[0_18px_40px_-16px_rgba(0,0,0,0.6)]" style={{ '--fd': '1.2s' } as CSSProperties}>
          <span className="dot-live" aria-hidden />
          Open to projects
        </div>
      </div>
    </div>
  )
}
