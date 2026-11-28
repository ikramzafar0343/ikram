'use client'

type ScrollerLike = {
  scrollTo: (target: string | number, options?: { offset?: number; force?: boolean; immediate?: boolean }) => void
}

let scroller: ScrollerLike | null = null

/** SmoothScroll registers its Lenis instance here so other components can scroll through it. */
export function registerScroller(instance: ScrollerLike | null): void {
  scroller = instance
}

/** Scrolls to an in-page anchor such as "#work", through Lenis when it is running. */
export function scrollToHash(hash: string): void {
  const target = document.querySelector<HTMLElement>(hash)
  if (!target) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (scroller) scroller.scrollTo(hash, { force: true, immediate: reduce })
  else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  history.replaceState(null, '', hash === '#top' ? window.location.pathname : hash)
}
