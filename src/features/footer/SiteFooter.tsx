import { navHref, navItems, profile } from '@/content/profile'
import { BrandMark } from '@/shared/ui/BrandMark'
import { Swap } from '@/shared/ui/Swap'
import { TerminalSignoff } from './TerminalSignoff'

export function SiteFooter({ base = '' }: { base?: '' | '/' }) {
  return (
    <footer className="on-night overflow-hidden bg-night text-paper">
      <div className="shell pb-10 pt-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Available for new projects</p>
            <a href={navHref('#contact', base)} className="mt-4 block text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-none tracking-[-0.05em]">
              <Swap>Let&apos;s talk →</Swap>
            </a>
          </div>
          <TerminalSignoff />
        </div>

        <div className="mt-16 grid gap-8 border-t border-night-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer">
            <ul className="space-y-1">
              {navItems.map((n) => (
                <li key={n.href}>
                  <a href={navHref(n.href, base)} className="inline-flex min-h-10 items-center text-night-muted transition-colors hover:text-paper">
                    <Swap>{n.label}</Swap>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex gap-2 lg:col-span-2">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in a new tab)`} className="grid size-12 place-items-center rounded-full border border-night-line text-night-muted transition-colors hover:border-paper hover:text-paper">
                  <BrandMark name={s.icon} size={18} />
                </a>
              </li>
            ))}
          </ul>
          <div className="text-sm text-night-muted lg:text-right">
            <p>{profile.location}</p>
            <a href={profile.cv} download className="mt-1 inline-flex min-h-10 items-center hover:text-paper">
              <Swap>Download CV</Swap>
            </a>
          </div>
        </div>

        <svg viewBox="0 0 1000 230" className="pointer-events-none mt-12 w-full select-none" aria-hidden>
          <text x="500" y="200" textAnchor="middle" fill="#151515" fontSize="270" fontWeight="600" letterSpacing="-14" style={{ fontFamily: 'var(--font-sans)' }}>
            IKRAM
          </text>
        </svg>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-night-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Hand-built in Next.js.</p>
          <a href={base === '' ? '#top' : '#main'} className="hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
