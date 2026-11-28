import Link from 'next/link'
import { profile } from '@/content/profile'
import { JsonLd } from './JsonLd'

export type Crumb = { name: string; href: string }

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. */
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="font-mono text-xs uppercase tracking-wider text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              {i < items.length - 1 ? (
                <>
                  <Link href={c.href} className="transition-colors hover:text-ink">
                    {c.name}
                  </Link>
                  <span aria-hidden>/</span>
                </>
              ) : (
                <span aria-current="page" className="text-ink">
                  {c.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: `${profile.siteUrl}${c.href}` })),
        }}
      />
    </>
  )
}
