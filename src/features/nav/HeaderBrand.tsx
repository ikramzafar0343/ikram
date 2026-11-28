import { profile } from '@/content/profile'
import { SIGNATURE_PATH } from './signature'

/** Handwritten signature (traced artwork) that writes itself on, with a swoosh drawn beneath "Ikram". */
export function HeaderBrand({ base = '' }: { base?: '' | '/' }) {
  return (
    <a href={base === '' ? '#top' : '/'} className="group flex min-h-11 items-center" aria-label={`${profile.name} — home`}>
      <svg viewBox="0 0 362 112" className="h-11 w-auto text-ink sm:h-12" aria-hidden focusable={false}>
        <path className="sig-ink" d={SIGNATURE_PATH} fill="currentColor" fillRule="evenodd" />
        <path
          className="sig-swoosh"
          pathLength={1}
          d="M56 104 C 90 96, 130 90, 176 84"
          fill="none"
          stroke="#8a8a8a"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </a>
  )
}
