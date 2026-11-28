import type { CSSProperties, ReactNode } from 'react'
import type { ServiceKey } from '@/content/career'

const sd = (ms: number) => ({ '--sd': `${ms}ms` }) as CSSProperties

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="size-full" aria-hidden>
      {children}
    </svg>
  )
}

/** Large line symbols for the service cards. Strokes draw in on scroll; the group drifts on hover. */
export const symbols: Record<ServiceKey, ReactNode> = {
  web: (
    <Frame>
      <path className="draw" pathLength={1} d="M70 50 L22 100 L70 150" />
      <path className="draw" pathLength={1} style={sd(200)} d="M130 50 L178 100 L130 150" />
      <path className="draw" pathLength={1} style={sd(400)} d="M115 36 L85 164" />
    </Frame>
  ),
  commerce: (
    <Frame>
      <path className="draw" pathLength={1} d="M40 70 H160 L150 172 H50 Z" />
      <path className="draw" pathLength={1} style={sd(300)} d="M72 86 V58 a28 28 0 0 1 56 0 V86" />
    </Frame>
  ),
  hosting: (
    <Frame>
      <rect className="draw" pathLength={1} x="34" y="36" width="132" height="38" rx="10" />
      <rect className="draw" pathLength={1} style={sd(200)} x="34" y="82" width="132" height="38" rx="10" />
      <rect className="draw" pathLength={1} style={sd(400)} x="34" y="128" width="132" height="38" rx="10" />
      <path className="draw" pathLength={1} style={sd(600)} d="M56 55 h0 M56 101 h0 M56 147 h0" strokeWidth="10" />
    </Frame>
  ),
  ai: (
    <Frame>
      <path className="draw" pathLength={1} d="M100 26 C106 74 126 94 174 100 C126 106 106 126 100 174 C94 126 74 106 26 100 C74 94 94 74 100 26 Z" />
      <path className="draw" pathLength={1} style={sd(400)} d="M160 30 C162 44 168 50 182 52 C168 54 162 60 160 74 C158 60 152 54 138 52 C152 50 158 44 160 30 Z" />
    </Frame>
  ),
}

/** Featured card illustration: a tilted browser window with floating "coins" — original, monochrome. */
export function FeaturedIllustration() {
  return (
    <svg viewBox="0 0 260 220" fill="none" className="w-full" aria-hidden>
      <g className="float" style={{ '--fd': '0s' } as CSSProperties}>
        <g transform="rotate(-9 130 120)">
          <rect x="40" y="58" width="180" height="124" rx="14" fill="#1c1c1c" stroke="#3a3a3a" strokeWidth="2" />
          <path d="M40 84 H220" stroke="#3a3a3a" strokeWidth="2" />
          <circle cx="56" cy="71" r="4" fill="#4a4a4a" />
          <circle cx="70" cy="71" r="4" fill="#4a4a4a" />
          <circle cx="84" cy="71" r="4" fill="#4a4a4a" />
          <rect x="58" y="100" width="90" height="10" rx="5" fill="#ffffff" />
          <rect x="58" y="118" width="130" height="6" rx="3" fill="#5a5a5a" />
          <rect x="58" y="130" width="110" height="6" rx="3" fill="#5a5a5a" />
          <rect x="58" y="150" width="54" height="18" rx="9" fill="#ffffff" />
        </g>
      </g>
      <g className="float" style={{ '--fd': '-1.6s' } as CSSProperties}>
        <circle cx="210" cy="46" r="26" fill="#ffffff" />
        <circle cx="210" cy="46" r="18" stroke="#0a0a0a" strokeWidth="3" />
        <path d="M204 40 L198 46 L204 52 M216 40 L222 46 L216 52" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="float" style={{ '--fd': '-3s' } as CSSProperties}>
        <circle cx="38" cy="176" r="20" fill="#d4d4d4" />
        <circle cx="38" cy="176" r="13" stroke="#0a0a0a" strokeWidth="3" />
        <path d="M38 169 V183 M33 172 h7 a3 3 0 0 1 0 6 h-4 a3 3 0 0 0 0 6 h7" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g className="float" style={{ '--fd': '-2.2s' } as CSSProperties}>
        <circle cx="232" cy="178" r="12" fill="#6a6a6a" />
      </g>
    </svg>
  )
}
