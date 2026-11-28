import { Fragment, type CSSProperties } from 'react'

type Props = {
  text: string
  /** Index offset so several SplitWords can share one stagger sequence. */
  offset?: number
  className?: string
}

/** Server-rendered word split; the parent's .words-load / .words-view class drives the animation. */
export function SplitWords({ text, offset = 0, className }: Props) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="word">
            <span style={{ '--i': i + offset } as CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  )
}
