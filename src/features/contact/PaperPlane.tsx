import type { CSSProperties } from 'react'

/** Paper plane on a dashed flight path; the path draws in, the plane floats. */
export function PaperPlane() {
  return (
    <svg viewBox="0 0 220 140" fill="none" className="w-44 sm:w-56" aria-hidden data-draw>
      <path className="draw" pathLength={1} d="M8 120 C 50 120, 60 70, 100 78 S 150 110, 168 52" stroke="currentColor" strokeWidth="1.5" strokeDasharray="0.012 0.012" />
      <g className="float" style={{ '--fd': '-1s' } as CSSProperties}>
        <g className="pop" style={{ '--sd': '900ms' } as CSSProperties}>
          <path d="M150 40 L212 14 L184 74 L172 54 Z" fill="currentColor" />
          <path d="M172 54 L212 14 L164 46 Z" fill="#6b6b6b" />
          <path d="M172 54 L176 70 L184 74" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  )
}
