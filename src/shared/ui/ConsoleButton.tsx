'use client'

import { CONSOLE_EVENT } from '@/shared/lib/events'

/** Opens the terminal console (same as ⌘/Ctrl+K). */
export function ConsoleButton({ label = 'Open terminal', compact = false }: { label?: string; compact?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSOLE_EVENT))}
      className={
        compact
          ? 'inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-mono text-xs transition-colors hover:border-ink'
          : 'inline-flex min-h-[3.1rem] items-center gap-2 rounded-full px-4 font-mono text-sm text-muted transition-colors hover:text-ink'
      }
    >
      <span aria-hidden>{'>_'}</span> {label}
      <kbd className="hidden rounded border border-line px-1.5 py-0.5 text-[0.65rem] sm:inline">⌘K</kbd>
    </button>
  )
}
