'use client'

import { useRef, type ReactNode } from 'react'
import { useScrollProgress } from '@/shared/lib/useScrollProgress'

type Props = { children: ReactNode; className?: string; start?: number; end?: number }

/** Wrapper that exposes its scroll progress as the --p CSS variable to server-rendered children. */
export function ProgressBox({ children, className, start, end }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, { ...(start === undefined ? {} : { start }), ...(end === undefined ? {} : { end }) })
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
