import { Fragment, type CSSProperties } from 'react'

type Props = { text: string; offset?: number; className?: string }

/** Each letter sits in its own mask; `.letters-load` on an ancestor makes them rise in sequence. */
export function SplitChars({ text, offset = 0, className }: Props) {
  let i = offset
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, w, words) => (
        <Fragment key={`${word}-${w}`}>
          <span className="inline-block whitespace-nowrap" aria-hidden>
            {[...word].map((ch, c) => (
              <span key={`${ch}-${c}`} className="char">
                <span style={{ '--i': i++ } as CSSProperties}>{ch}</span>
              </span>
            ))}
          </span>
          {w < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
