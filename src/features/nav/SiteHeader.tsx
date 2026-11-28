'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { LOCK_EVENT, UNLOCK_EVENT } from '@/shared/lib/events'
import { MenuDialog } from './MenuDialog'

export function SiteHeader({ brand, nav, actions, base = '' }: { brand: ReactNode; nav: ReactNode; actions: ReactNode; base?: '' | '/' }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMenu = () => {
    dialogRef.current?.showModal()
    setOpen(true)
    window.dispatchEvent(new Event(LOCK_EVENT))
  }
  const onClosed = () => {
    setOpen(false)
    window.dispatchEvent(new Event(UNLOCK_EVENT))
  }

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500',
          scrolled ? 'bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
          {brand}
          {nav}

          <div className="flex items-center gap-2 sm:gap-3">
            {actions}
            <button
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-ink pl-5 pr-4 font-semibold text-paper transition-transform active:scale-95 lg:hidden"
            >
              Menu
              <span className="flex w-4 flex-col gap-[5px]" aria-hidden>
                <span className="h-[1.5px] w-full bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
                <span className="h-[1.5px] w-2/3 self-end bg-current transition-all duration-300 group-hover:w-full" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuDialog ref={dialogRef} onClosed={onClosed} base={base} />
    </>
  )
}
