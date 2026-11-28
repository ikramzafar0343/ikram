import { navHref, navItems } from '@/content/profile'
import { Swap } from '@/shared/ui/Swap'

export function HeaderNav({ base = '' }: { base?: '' | '/' }) {
  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-1 rounded-full border border-line bg-paper/70 p-1 backdrop-blur">
        {navItems.map((n) => (
          <li key={n.href}>
            <a href={navHref(n.href, base)} className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors hover:bg-paper-2">
              <Swap>{n.label}</Swap>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
