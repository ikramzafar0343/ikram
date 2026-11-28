'use client'

import { useRef, type ReactNode } from 'react'
import { useScrollProgress } from '@/shared/lib/useScrollProgress'

/** Outline text that fills solid from left to right as it scrolls through the viewport. */
export function FillText({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useScrollProgress(ref, { start: 0.9, end: 0.35 })
  return (
    <p ref={ref} className={`fill-text ${className ?? ''}`}>
      {children}
    </p>
  )
}
