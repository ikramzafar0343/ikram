type Variant = 'loop' | 'wave' | 'hook'

const shapes: Record<Variant, { box: string; d: string }> = {
  loop: { box: '0 0 720 320', d: 'M-40 270 C 110 250, 190 90, 320 110 C 450 130, 390 300, 300 250 C 210 200, 350 40, 520 58 C 640 72, 690 170, 780 130' },
  wave: { box: '0 0 520 340', d: 'M-20 310 C 40 130, 140 60, 160 180 C 180 300, 60 330, 90 200 C 120 70, 240 20, 250 140 C 258 230, 230 260, 280 170 C 330 80, 400 40, 420 150 C 440 260, 480 300, 560 230' },
  hook: { box: '0 0 340 220', d: 'M-10 210 C 50 70, 200 30, 222 118 C 238 186, 150 210, 160 140 C 170 70, 280 60, 360 10' },
}

type Props = {
  variant?: Variant
  /** "load" draws once after the page appears; "view" draws when scrolled into view. */
  mode?: 'load' | 'view'
  tone?: 'ink' | 'paper'
  width?: number
  className?: string
}

/** Thick hand-drawn style ribbon that draws itself in. Purely decorative. */
export function Ribbon({ variant = 'loop', mode = 'view', tone = 'ink', width = 34, className }: Props) {
  const s = shapes[variant]
  return (
    <div className={`rb pointer-events-none ${mode === 'load' ? 'rb-load' : 'rb-view'} ${className ?? ''}`} data-observe={mode === 'view' ? '' : undefined} aria-hidden>
      <svg viewBox={s.box} fill="none" className="size-full overflow-visible">
        <path d={s.d} pathLength={1} stroke={tone === 'ink' ? 'var(--color-ink)' : 'var(--color-paper)'} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
