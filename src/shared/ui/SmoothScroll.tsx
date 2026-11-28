'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { LOCK_EVENT, UNLOCK_EVENT } from '@/shared/lib/events'
import { registerScroller } from '@/shared/lib/scroll'


// Lenis is imported lazily, so the instance is typed structurally.
type LenisLike = {
  raf: (t: number) => void
  stop: () => void
  start: () => void
  destroy: () => void
  resize: () => void
  scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void
}

/**
 * Lenis smooth scrolling, loaded after first paint and skipped for reduced motion.
 * Other components pause it with the lock/unlock window events (intro, menu).
 */
export function SmoothScroll() {
  const pathname = usePathname()
  const lenisRef = useRef<LenisLike | null>(null)
  const firstPath = useRef(true)

  // New page: start at the top (unless the URL targets a section) and re-measure the page height.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false
      return
    }
    if (window.location.hash) return
    window.scrollTo(0, 0)
    lenisRef.current?.resize()
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
  }, [pathname])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let lenis: LenisLike | null = null
    let frame = 0
    let cancelled = false
    let locked = document.documentElement.dataset.intro !== 'seen'

    const loop = (t: number) => {
      lenis?.raf(t)
      frame = requestAnimationFrame(loop)
    }
    const lock = () => {
      locked = true
      lenis?.stop()
    }
    const unlock = () => {
      locked = false
      lenis?.start()
    }
    window.addEventListener(LOCK_EVENT, lock)
    window.addEventListener(UNLOCK_EVENT, unlock)

    const boot = async () => {
      const { default: Lenis } = await import('lenis')
      if (cancelled) return
      const instance = new Lenis({ duration: 1.15, anchors: true, autoRaf: false })
      lenis = instance
      lenisRef.current = instance
      registerScroller(instance)
      if (locked) instance.stop()
      frame = requestAnimationFrame(loop)
    }
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200))
    idle(() => {
      boot().catch(() => {
        /* Native scrolling remains if Lenis fails to load. */
      })
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      window.removeEventListener(LOCK_EVENT, lock)
      window.removeEventListener(UNLOCK_EVENT, unlock)
      registerScroller(null)
      lenis?.destroy()
      lenisRef.current = null
    }
  }, [])
  return null
}
