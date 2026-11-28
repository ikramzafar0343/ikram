import { profile } from '@/content/profile'

/** Monogram mark: the I and Z strokes draw in on load. */
export function HeaderBrand() {
  return (
    <a href="#top" className="group flex min-h-11 items-center gap-3" aria-label={`${profile.name} — home`}>
      <span className="grid size-10 place-items-center rounded-full bg-ink text-paper transition-transform duration-500 group-hover:rotate-[-8deg]">
        <svg viewBox="0 0 32 32" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M8 7 V25" className="brand-stroke" pathLength={1} />
          <path d="M14 7 H24 L14 25 H24" className="brand-stroke" pathLength={1} style={{ animationDelay: '0.25s' }} />
        </svg>
      </span>
      <span className="hidden font-semibold tracking-tight sm:inline">
        Ikram Zafar<span className="text-muted">.</span>
      </span>
    </a>
  )
}
