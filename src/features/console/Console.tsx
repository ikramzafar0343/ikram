'use client'

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from 'react'
import { CONSOLE_EVENT, LOCK_EVENT, UNLOCK_EVENT } from '@/shared/lib/events'
import { scrollToHash } from '@/shared/lib/scroll'
import { complete, run, type ConsoleData, type Line } from './commands'
import { BootLines } from './BootLines'

type Props = { data: ConsoleData; checks: ReadonlyArray<readonly [string, string]> }

const chips = ['help', 'work', 'about', 'contact'] as const

/** First visit: a boot sequence that you can launch past or start typing into. Later: ⌘/Ctrl+K opens it as a console. */
export function Console({ data, checks }: Props) {
  const [lines, setLines] = useState<Line[]>([])
  const [booted, setBooted] = useState(true)
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [value, setValue] = useState('')
  const [pressed, setPressed] = useState(false)
  const history = useRef<string[]>([])
  const cursor = useRef(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  const isIntro = () => document.documentElement.dataset.intro !== 'seen'

  const close = useCallback(() => {
    const root = document.documentElement
    setLeaving(true)
    if (root.dataset.intro !== 'seen') {
      root.dataset.intro = 'seen'
      try {
        sessionStorage.setItem('iz-intro', 'seen')
      } catch {
        /* Private mode: the intro simply shows again next visit. */
      }
    }
    window.dispatchEvent(new Event(UNLOCK_EVENT))
    window.setTimeout(() => {
      setLeaving(false)
      setOpen(false)
      document.getElementById('main')?.focus({ preventScroll: true })
    }, 1050)
  }, [])

  const openConsole = useCallback(() => {
    if (isIntro()) return
    setBooted(false)
    setOpen(true)
    window.dispatchEvent(new Event(LOCK_EVENT))
    window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 50)
  }, [])

  useEffect(() => {
    if (isIntro()) window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 300)
    const onKey = (e: globalThis.KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target !== inputRef.current
      if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '`' && !typing)) {
        e.preventDefault()
        if (open) close()
        else openConsole()
      } else if (e.key === 'Enter' && isIntro() && e.target !== inputRef.current && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault()
        close()
      } else if (e.key === 'Escape' && (open || isIntro())) {
        e.preventDefault()
        close()
      }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener(CONSOLE_EVENT, openConsole)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(CONSOLE_EVENT, openConsole)
    }
  }, [open, close, openConsole])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [lines])

  const execute = (raw: string) => {
    const typed = raw.trim()
    if (!typed) {
      close()
      return
    }
    history.current = [typed, ...history.current].slice(0, 30)
    cursor.current = -1
    const result = run(typed, data)
    const echo: Line = { kind: 'in', text: typed }
    const action = result.action
    if (action?.type === 'clear') {
      setBooted(false)
      setLines([])
    } else setLines((prev) => [...prev, echo, ...result.lines])
    if (!action) return
    if (action.type === 'launch') close()
    else if (action.type === 'open') window.open(action.url, '_blank', 'noopener,noreferrer')
    else if (action.type === 'copy') navigator.clipboard?.writeText(action.text).catch(() => undefined)
    else if (action.type === 'download') window.location.assign(action.url)
    else if (action.type === 'scroll') {
      close()
      window.setTimeout(() => scrollToHash(action.hash), 1100)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const typed = value
    setValue('')
    if (typed.trim() || open) {
      execute(typed)
      return
    }
    // Empty prompt during boot: show the Enter key going down, then open the site.
    setPressed(true)
    window.setTimeout(() => {
      setPressed(false)
      execute('')
    }, 160)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab' && value) {
      e.preventDefault()
      setValue(complete(value, data))
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const next = Math.max(-1, Math.min(history.current.length - 1, cursor.current + (e.key === 'ArrowUp' ? 1 : -1)))
      cursor.current = next
      setValue(next === -1 ? '' : (history.current[next] ?? ''))
    }
  }

  const tone: Record<Line['kind'], string> = { in: 'text-paper', out: 'text-paper/85', muted: 'text-night-muted', error: 'text-paper underline decoration-dotted' }

  return (
    <div
      className="intro fixed inset-0 z-[90] items-center justify-center bg-night p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="console-title"
      data-open={open ? '' : undefined}
      data-leaving={leaving ? '' : undefined}
    >
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(60%_50%_at_50%_40%,#1f1f1f_0%,transparent_70%)]" aria-hidden />
      <div className="relative flex h-[min(40rem,88dvh)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-night-line bg-night-2 font-mono text-[0.8rem] text-paper shadow-[0_40px_140px_-30px_rgba(0,0,0,0.8)] sm:text-[0.88rem]">
        <div className="flex items-center gap-2 border-b border-night-line px-4 py-3">
          <span className="size-3 rounded-full bg-night-3" aria-hidden />
          <span className="size-3 rounded-full bg-night-3" aria-hidden />
          <span className="size-3 rounded-full bg-night-3" aria-hidden />
          <h2 id="console-title" className="ml-2 flex-1 truncate text-xs font-normal tracking-normal text-night-muted">
            ikram@portfolio — zsh
          </h2>
          <kbd className="hidden rounded border border-night-line px-1.5 py-0.5 text-[0.65rem] text-night-muted sm:inline">⌘K</kbd>
          {open ? (
            <button type="button" onClick={close} className="rounded-full bg-paper px-3.5 py-1.5 font-sans text-xs font-semibold text-ink transition-transform active:scale-95">
              Close
            </button>
          ) : null}
        </div>

        <div ref={bodyRef} className="flex-1 overflow-y-auto px-5 py-5 leading-relaxed sm:px-7" data-lenis-prevent onClick={() => inputRef.current?.focus()}>
          {booted ? <BootLines checks={checks} /> : null}
          <ul aria-live="polite" className="space-y-1">
            {lines.map((line, i) => (
              <li key={i} className={`out-line whitespace-pre-wrap break-words ${tone[line.kind]}`} style={{ '--i': i % 12 } as CSSProperties}>
                {line.kind === 'in' ? <span className="text-night-muted">~ $ </span> : null}
                {line.href ? (
                  <a href={line.href} target="_blank" rel="noopener noreferrer" className="decoration-paper underline-offset-4 hover:underline">
                    {line.text}
                  </a>
                ) : (
                  line.text
                )}
              </li>
            ))}
          </ul>
          <form onSubmit={onSubmit} className={booted ? 'term-line mt-3 flex items-center gap-2' : 'mt-3 flex items-center gap-2'} style={{ '--i': checks.length + 1 } as CSSProperties}>
            <label htmlFor="console-input" className="shrink-0 text-night-muted">
              ~ $
            </label>
            <input
              ref={inputRef}
              id="console-input"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="go"
              placeholder="type help, or press Enter"
              className="min-w-0 flex-1 bg-transparent text-paper caret-paper outline-none placeholder:text-night-muted/70"
            />
            {open ? null : (
              <button
                type="submit"
                data-pressed={pressed ? '' : undefined}
                aria-label="Enter — open the site"
                className="enter-key enter-ready inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-paper px-4 font-sans text-sm font-semibold text-ink"
              >
                Enter <span aria-hidden>↵</span>
              </button>
            )}
          </form>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-night-line px-4 py-3">
          {chips.map((c) => (
            <button key={c} type="button" onClick={() => execute(c)} className="min-h-9 rounded-full border border-night-line px-3.5 text-xs text-night-muted transition-colors hover:border-paper hover:text-paper">
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
