import type { CSSProperties, ReactNode } from 'react'

const sd = (ms: number) => ({ '--sd': `${ms}ms` }) as CSSProperties

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-full" aria-hidden>
      {children}
    </svg>
  )
}

/** Small line illustrations for the four process steps; they draw in when the section is shown. */
export const stepIcons: ReactNode[] = [
  <Icon key="discover">
    <circle className="draw" pathLength={1} cx="21" cy="21" r="11" />
    <path className="draw" pathLength={1} style={sd(500)} d="M29 29 L40 40" />
    <path className="draw" pathLength={1} style={sd(800)} d="M17 18 a5 5 0 0 1 8 0" />
  </Icon>,
  <Icon key="design">
    <rect className="draw" pathLength={1} x="7" y="9" width="34" height="26" rx="3" />
    <path className="draw" pathLength={1} style={sd(400)} d="M7 16 H41 M14 22 H26 M14 28 H22" />
    <path className="draw" pathLength={1} style={sd(800)} d="M32 24 l6 14 l-3 -1 l-2 4 l-2 -1 l2 -4 l-3 -1 z" />
  </Icon>,
  <Icon key="build">
    <path className="draw" pathLength={1} d="M17 14 L7 24 L17 34" />
    <path className="draw" pathLength={1} style={sd(300)} d="M31 14 L41 24 L31 34" />
    <path className="draw" pathLength={1} style={sd(600)} d="M27 10 L21 38" />
  </Icon>,
  <Icon key="ship">
    <path className="draw" pathLength={1} d="M24 6 C32 12 34 22 32 32 H16 C14 22 16 12 24 6 Z" />
    <circle className="draw" pathLength={1} style={sd(400)} cx="24" cy="19" r="3.5" />
    <path className="draw" pathLength={1} style={sd(700)} d="M16 26 L10 32 L16 34 M32 26 L38 32 L32 34 M21 37 L24 43 L27 37" />
  </Icon>,
]
