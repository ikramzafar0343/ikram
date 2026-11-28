import type { CSSProperties } from 'react'

const COMMAND = 'npx @ikramzafar/start'

/** The boot sequence: typed command, progress bar, then checklist lines revealed through a sliding mask. */
export function BootLines({ checks }: { checks: ReadonlyArray<readonly [string, string]> }) {
  return (
    <div className="mb-4 space-y-2">
      <p className="text-night-muted">Last login: today on ttys001</p>
      <p>
        <span className="text-night-muted">~ $</span>{' '}
        <span className="term-cmd" style={{ '--n': COMMAND.length } as CSSProperties}>
          {COMMAND}
        </span>
      </p>
      <div className="flex items-center gap-3 text-night-muted">
        <span className="shrink-0">fetching ikram@3.0.0</span>
        <span className="h-px flex-1 overflow-hidden bg-night-line">
          <span className="term-bar block h-full w-full bg-paper" />
        </span>
      </div>
      <ul className="space-y-1.5 pt-2">
        {checks.map(([key, value], i) => (
          <li key={key} className="term-line grid grid-cols-[1.1rem_5.5rem_1fr] gap-x-2" style={{ '--i': i } as CSSProperties}>
            <span aria-hidden>✓</span>
            <span className="text-night-muted">{key}</span>
            <span>{value}</span>
          </li>
        ))}
      </ul>
      <p className="term-line pt-2 text-night-muted" style={{ '--i': checks.length } as CSSProperties}>
        Ready. Press <kbd className="rounded bg-night-3 px-1.5 py-0.5 text-paper">Enter</kbd> to launch the site, or type{' '}
        <span className="text-paper">help</span> to explore from here.
      </p>
    </div>
  )
}
