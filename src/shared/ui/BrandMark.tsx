import type { SVGProps } from 'react'
import { brandIcons, type BrandName } from './brandIcons'

type Props = SVGProps<SVGSVGElement> & { name: BrandName; size?: number; title?: string }

/** Monochrome brand logo (currentColor) drawn from the page's single <BrandSprite>, so each path ships once. */
export function BrandMark({ name, size = 24, title, ...rest }: Props) {
  return (
    <svg
      viewBox={brandIcons[name].viewBox}
      width={size}
      height={size}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable={false}
      {...rest}
    >
      <use href={`#bi-${name}`} />
    </svg>
  )
}

/** Hidden sprite with one <symbol> per brand used on the page. Render once, near the top of <body>. */
export function BrandSprite({ names }: { names: readonly BrandName[] }) {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden focusable={false}>
      {[...new Set(names)].map((n) => (
        <symbol key={n} id={`bi-${n}`} viewBox={brandIcons[n].viewBox}>
          <path d={brandIcons[n].d} />
        </symbol>
      ))}
    </svg>
  )
}
