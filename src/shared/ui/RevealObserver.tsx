'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * One shared IntersectionObserver for the page: marks every [data-reveal] / [data-mask] / [data-draw] /
 * [data-observe] / .words-view element with data-shown the first time it enters view. It re-scans on every
 * route change, because client-side navigation keeps this component mounted while the page content changes.
 */
export function RevealObserver() {
  const pathname = usePathname()
  useEffect(() => {
    // Subpages have no intro overlay; inline scripts don't run on client navigation, so set it here too.
    if (!document.querySelector('.intro')) document.documentElement.dataset.intro = 'seen'
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown]), [data-mask]:not([data-shown]), [data-draw]:not([data-shown]), [data-observe]:not([data-shown]), .words-view:not([data-shown])')
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-shown', ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-shown', '')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return null
}
