'use client'

import { CONSOLE_EVENT } from '@/shared/lib/events'

/** Terminal-style sign-off that opens the console. */
export function TerminalSignoff() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSOLE_EVENT))}
      className="group inline-flex min-h-12 items-center gap-3 self-start rounded-xl border border-night-line bg-night-2 px-4 font-mono text-sm transition-colors hover:border-paper md:self-auto"
    >
      <span className="text-night-muted">~ $</span>
      <span>npx @ikramzafar/start</span>
      <span className="term-caret h-4 w-2 text-paper" aria-hidden />
      <span className="sr-only">Open the terminal</span>
    </button>
  )
}
