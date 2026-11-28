import type { CSSProperties } from 'react'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/** Server-rendered odometer: every digit column rolls from 0 to its value (CSS, triggered by [data-shown]). */
export function Odometer({ value, suffix = '' }: { value: number; suffix?: string }) {
  const chars = String(value).split('')
  return (
    <span data-observe className="inline-flex items-baseline">
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span className="odo tabular-nums" aria-hidden>
        {chars.map((c, i) => (
          // The invisible final digit sets the cell width, so "14" isn't spaced like "88".
          <span key={i} className="relative inline-block">
            <span className="invisible">{c}</span>
            <span className="odo-col absolute left-1/2 top-0 text-center" style={{ '--n': Number(c), '--i': i } as CSSProperties}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
      {suffix ? (
        <span className="odo-suffix" aria-hidden>
          {suffix}
        </span>
      ) : null}
    </span>
  )
}
