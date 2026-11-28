import type { CSSProperties } from 'react'

const fd = (s: string) => ({ '--fd': s }) as CSSProperties

/** E-commerce: a tilted product card with an add-to-cart bar and a floating price coin. */
export function CommerceArt() {
  return (
    <svg viewBox="0 0 260 220" fill="none" className="w-full" aria-hidden>
      <g className="float" style={fd('0s')}>
        <g transform="rotate(7 130 120)">
          <rect x="62" y="40" width="136" height="150" rx="14" fill="#1c1c1c" stroke="#3a3a3a" strokeWidth="2" />
          <rect x="76" y="54" width="108" height="72" rx="8" fill="#2a2a2a" />
          <path d="M112 76 h36 l-4 32 h-28 z M118 76 v-6 a12 12 0 0 1 24 0 v6" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
          <rect x="76" y="136" width="70" height="8" rx="4" fill="#ffffff" />
          <rect x="76" y="150" width="46" height="6" rx="3" fill="#5a5a5a" />
          <rect x="76" y="166" width="108" height="16" rx="8" fill="#ffffff" />
        </g>
      </g>
      <g className="float" style={fd('-1.4s')}>
        <circle cx="206" cy="52" r="25" fill="#ffffff" />
        <path d="M206 40 V64 M199 45 h10 a5 5 0 0 1 0 10 h-6 a5 5 0 0 0 0 10 h11" stroke="#0a0a0a" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="float" style={fd('-2.6s')}>
        <circle cx="46" cy="170" r="18" fill="#d4d4d4" />
        <path d="M38 162 h4 l5 14 h10 l3 -9 h-16" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

/** Hosting: a server rack with blinking status lights and an uptime badge. */
export function HostingArt() {
  return (
    <svg viewBox="0 0 260 220" fill="none" className="w-full" aria-hidden>
      <g className="float" style={fd('0s')}>
        {[48, 98, 148].map((y, i) => (
          <g key={y}>
            <rect x="58" y={y} width="144" height="40" rx="10" fill="#1c1c1c" stroke="#3a3a3a" strokeWidth="2" />
            <circle cx="80" cy={y + 20} r="5" fill="#ffffff" className="blink" style={{ animationDelay: `${i * 0.4}s` }} />
            <circle cx="96" cy={y + 20} r="5" fill="#5a5a5a" />
            <rect x="140" y={y + 14} width="46" height="4" rx="2" fill="#4a4a4a" />
            <rect x="140" y={y + 22} width="34" height="4" rx="2" fill="#4a4a4a" />
          </g>
        ))}
      </g>
      <g className="float" style={fd('-1.8s')}>
        <rect x="160" y="18" width="88" height="34" rx="17" fill="#ffffff" />
        <circle cx="178" cy="35" r="5" fill="#0a0a0a" />
        <text x="190" y="40" fill="#0a0a0a" fontSize="14" fontWeight="700" fontFamily="ui-monospace, monospace">99.9%</text>
      </g>
      <g className="float" style={fd('-3s')}>
        <circle cx="34" cy="186" r="14" fill="#6a6a6a" />
      </g>
    </svg>
  )
}

/** AI features: an assistant chat window with a typing reply and a sparkle coin. */
export function AiArt() {
  return (
    <svg viewBox="0 0 260 220" fill="none" className="w-full" aria-hidden>
      <g className="float" style={fd('0s')}>
        <g transform="rotate(-6 130 120)">
          <rect x="44" y="50" width="172" height="132" rx="14" fill="#1c1c1c" stroke="#3a3a3a" strokeWidth="2" />
          <rect x="60" y="68" width="92" height="22" rx="11" fill="#3a3a3a" />
          <rect x="108" y="100" width="92" height="38" rx="12" fill="#ffffff" />
          <rect x="120" y="110" width="58" height="5" rx="2.5" fill="#0a0a0a" />
          <rect x="120" y="120" width="42" height="5" rx="2.5" fill="#0a0a0a" />
          <g className="typing">
            <circle cx="74" cy="160" r="4" fill="#ffffff" />
            <circle cx="88" cy="160" r="4" fill="#ffffff" />
            <circle cx="102" cy="160" r="4" fill="#ffffff" />
          </g>
        </g>
      </g>
      <g className="float" style={fd('-1.5s')}>
        <circle cx="212" cy="46" r="25" fill="#ffffff" />
        <path d="M212 32 C214 42 218 44 226 46 C218 48 214 50 212 60 C210 50 206 48 198 46 C206 44 210 42 212 32 Z" fill="#0a0a0a" />
      </g>
      <g className="float" style={fd('-2.8s')}>
        <circle cx="40" cy="184" r="16" fill="#d4d4d4" />
      </g>
    </svg>
  )
}
