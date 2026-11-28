import type { ReactNode } from 'react'

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="filter-icon" aria-hidden focusable={false}>
    {d}
  </svg>
)

/** One consistent line-icon set for the work filter (rendered on the server, passed to the client chips). */
export const filterIcons: Record<string, ReactNode> = {
  All: icon(<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>),
  Hosting: icon(<><rect x="4" y="4" width="16" height="7" rx="2" /><rect x="4" y="13" width="16" height="7" rx="2" /><path d="M8 7.5h.01M8 16.5h.01" /></>),
  Travel: icon(<path d="M10.5 13.5 4 12l1-2 7 .5 4-5a2 2 0 0 1 3 2.6l-4.2 4.6.6 7-2 1-1.6-6.4-3.3 3.4.2 2.3-1.3 1-1.4-3.5-3.5-1.4 1-1.3 2.3.2z" />),
  Finance: icon(<><path d="M4 20h16" /><path d="M6 16l4-5 3 3 5-7" /><path d="M14 7h4v4" /></>),
  Commerce: icon(<><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>),
  Business: icon(<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>),
}
