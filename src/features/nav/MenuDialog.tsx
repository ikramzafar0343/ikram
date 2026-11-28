'use client'

import { useRef, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { navHref, navItems, profile } from '@/content/profile'
import { scrollToHash } from '@/shared/lib/scroll'
import { ArrowUpRight, Close, Download } from '@/shared/ui/icons'

type Props = {
  ref: RefObject<HTMLDialogElement | null>
  onClosed: () => void
  base: '' | '/'
}

export function MenuDialog({ ref, onClosed, base }: Props) {
  const pendingHash = useRef<string | null>(null)
  const close = () => ref.current?.close()
  const go = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    pendingHash.current = hash
    close()
  }
  const handleClose = () => {
    onClosed()
    const hash = pendingHash.current
    pendingHash.current = null
    if (hash) requestAnimationFrame(() => scrollToHash(hash))
  }

  return (
    <dialog
      ref={ref}
      onClose={handleClose}
      aria-label="Site menu"
      className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto on-night bg-night p-0 text-paper"
    >
      <div className="shell flex min-h-full flex-col">
        <div className="flex h-16 items-center justify-between sm:h-[4.5rem]">
          <span className="eyebrow">Menu</span>
          <button
            type="button"
            onClick={close}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper pl-5 pr-4 font-semibold text-ink transition-transform active:scale-95"
          >
            Close <Close size={16} />
          </button>
        </div>

        <div className="grid flex-1 gap-12 py-10 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:py-16">
          <nav aria-label="Sections">
            <ol className="space-y-1">
              {navItems.map((item, i) => (
                <li key={item.href} className="menu-item" style={{ '--i': i } as CSSProperties}>
                  <a
                    href={navHref(item.href, base)}
                    onClick={base === '' && item.href.startsWith('#') ? (e) => go(e, item.href) : close}
                    className="group flex items-baseline gap-4 py-1 text-[clamp(2.4rem,7vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] transition-colors hover:text-night-muted sm:gap-6"
                  >
                    <span className="font-mono text-sm font-normal tracking-normal text-night-muted">0{i + 1}</span>
                    <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="menu-item space-y-8 border-t border-night-line pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" style={{ '--i': navItems.length } as CSSProperties}>
            <div>
              <p className="eyebrow mb-3">Say hello</p>
              <a href={`mailto:${profile.email}`} className="link-underline break-all text-lg sm:text-xl">
                {profile.email}
              </a>
            </div>
            <div>
              <p className="eyebrow mb-3">Elsewhere</p>
              <ul className="grid grid-cols-2 gap-2">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-1.5 text-night-muted transition-colors hover:text-paper"
                    >
                      {s.label}
                      <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <a href={profile.cv} download className="btn border border-night-line text-paper hover:border-paper">
              <Download size={16} /> Download CV
            </a>
          </div>
        </div>
      </div>
    </dialog>
  )
}
