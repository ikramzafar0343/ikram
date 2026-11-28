'use client'

import { useCallback, useRef, type ReactNode } from 'react'
import { useScrollProgress } from '@/shared/lib/useScrollProgress'

type Props = { children: ReactNode; className?: string; start?: number; end?: number }

/**
 * Wrapper that exposes its scroll progress as the --p CSS variable to server-rendered children.
 * If it contains a path marked [data-track] and a circle marked [data-head], the head follows the path.
 */
export function ProgressBox({ children, className, start, end }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const geo = useRef<{ path: SVGPathElement; head: SVGCircleElement; len: number } | null>(null)
  const onProgress = useCallback((p: number) => {
    if (!geo.current) {
      const path = ref.current?.querySelector<SVGPathElement>('[data-track]')
      const head = ref.current?.querySelector<SVGCircleElement>('[data-head]')
      if (!path || !head) return
      geo.current = { path, head, len: path.getTotalLength() }
    }
    const { path, head, len } = geo.current
    const pt = path.getPointAtLength(len * p)
    head.setAttribute('cx', pt.x.toFixed(1))
    head.setAttribute('cy', pt.y.toFixed(1))
  }, [])
  useScrollProgress(ref, { ...(start === undefined ? {} : { start }), ...(end === undefined ? {} : { end }), onProgress })
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
