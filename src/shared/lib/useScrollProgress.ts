'use client'

import { useEffect, type RefObject } from 'react'

type Range = {
  /** Fraction of viewport height where progress starts (element top at this line → 0). */
  start?: number
  /** Fraction of viewport height where progress ends (element bottom at this line → 1). */
  end?: number
  /** Called with the new progress on every update (after --p is written). */
  onProgress?: (p: number) => void
}

/**
 * Writes the element's scroll progress (0→1) into its `--p` CSS variable.
 * Listens only while the element is near the viewport and never triggers React renders.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, { start = 1, end = 0, onProgress }: Range = {}): void {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1')
      onProgress?.(1)
      return
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const from = vh * start
      const to = vh * end
      const total = from - to + rect.height
      const raw = (from - rect.top) / (total || 1)
      const p = Math.min(1, Math.max(0, raw))
      el.style.setProperty('--p', p.toFixed(4))
      onProgress?.(p)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          window.addEventListener('scroll', onScroll, { passive: true })
          window.addEventListener('resize', onScroll, { passive: true })
          update()
        } else {
          window.removeEventListener('scroll', onScroll)
          window.removeEventListener('resize', onScroll)
        }
      },
      { rootMargin: '20% 0px' },
    )
    io.observe(el)
    update()

    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, start, end, onProgress])
}
