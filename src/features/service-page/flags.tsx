import type { ReactNode } from 'react'

export type FlagCode = 'pk' | 'us' | 'gb' | 'ae'

const Frame = ({ children, label }: { children: ReactNode; label: string }) => (
  <svg viewBox="0 0 30 20" className="flag h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-line" role="img" aria-label={label}>
    {children}
  </svg>
)

/** Small hand-drawn flags (simplified geometry). Greyscale by default, full colour on hover via CSS. */
export const flags: Record<FlagCode, ReactNode> = {
  pk: (
    <Frame label="Pakistan">
      <rect width="30" height="20" fill="#01411C" />
      <rect width="7.5" height="20" fill="#fff" />
      <circle cx="19" cy="10" r="5" fill="#fff" />
      <circle cx="20.4" cy="9" r="4.4" fill="#01411C" />
      <path d="M22.6 6.6l.5 1.4 1.5.1-1.2.9.4 1.4-1.2-.8-1.2.8.4-1.4-1.2-.9 1.5-.1z" fill="#fff" />
    </Frame>
  ),
  us: (
    <Frame label="United States">
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="13" height={(7 * 20) / 13} fill="#3C3B6E" />
      {[2.2, 5.4, 8.6].flatMap((y) => [2, 5, 8, 11].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#fff" />))}
    </Frame>
  ),
  gb: (
    <Frame label="United Kingdom">
      <rect width="30" height="20" fill="#012169" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#fff" strokeWidth="4" />
      <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M15 0v20M0 10h30" stroke="#fff" strokeWidth="6" />
      <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.4" />
    </Frame>
  ),
  ae: (
    <Frame label="United Arab Emirates">
      <rect width="30" height="6.7" fill="#00732F" />
      <rect y="6.7" width="30" height="6.6" fill="#fff" />
      <rect y="13.3" width="30" height="6.7" fill="#000" />
      <rect width="8" height="20" fill="#FF0000" />
    </Frame>
  ),
}
