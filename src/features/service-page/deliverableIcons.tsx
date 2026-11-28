import type { ReactNode } from 'react'
import type { DeliverableIcon } from '@/content/services/types'

const P = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-full" aria-hidden focusable={false}>
    {children}
  </svg>
)
const d = (path: string) => <path className="draw" pathLength={1} d={path} />

/** Line icons that draw in when their card is revealed. */
export const deliverableIcons: Record<DeliverableIcon, ReactNode> = {
  layout: <P>{d('M4 4h16v16H4zM4 9h16M9 9v11')}</P>,
  api: <P>{d('M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14')}</P>,
  auth: <P>{d('M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v2')}</P>,
  chart: <P>{d('M4 20h16M7 16v-5M12 16V7M17 16v-8')}</P>,
  cart: <P>{d('M3 4h3l2.4 11h10.2L21 8H7M10 20h.01M17 20h.01')}</P>,
  card: <P>{d('M3 6h18v12H3zM3 10h18M7 15h4')}</P>,
  box: <P>{d('M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10')}</P>,
  server: <P>{d('M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01')}</P>,
  shield: <P>{d('M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4')}</P>,
  gauge: <P>{d('M4 16a8 8 0 1 1 16 0M12 16l4-5M8 20h8')}</P>,
  spark: <P>{d('M12 3c.8 4.8 3.2 7.2 8 8-4.8.8-7.2 3.2-8 8-.8-4.8-3.2-7.2-8-8 4.8-.8 7.2-3.2 8-8z')}</P>,
  search: <P>{d('M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L21 21')}</P>,
  chat: <P>{d('M4 5h16v11H9l-5 4zM8 9h8M8 12h5')}</P>,
  plug: <P>{d('M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4')}</P>,
  code: <P>{d('M4 5h16v14H4zM8 10l-2 2 2 2M16 10l2 2-2 2M13 9l-2 6')}</P>,
  rocket: <P>{d('M12 3c4 3 5 8 4 12H8C7 11 8 6 12 3zM12 9.5h.01M8 15l-3 3 3 1M16 15l3 3-3 1M10 19l2 2 2-2')}</P>,
}
