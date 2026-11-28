import Link from 'next/link'
import type { ReactNode } from 'react'
import { profile } from '@/content/profile'
import { SiteFooter } from '@/features/footer/SiteFooter'
import { HeaderBrand } from '@/features/nav/HeaderBrand'
import { HeaderNav } from '@/features/nav/HeaderNav'
import { SiteHeader } from '@/features/nav/SiteHeader'
import { BrandSprite } from '@/shared/ui/BrandMark'
import { RevealObserver } from '@/shared/ui/RevealObserver'
import { Swap } from '@/shared/ui/Swap'
import { techBrands } from '@/shared/ui/TechIcon'
import './service.css'
import './service-ui.css'

// Service pages have no intro overlay: mark it seen before paint so load animations run at once.
const skipIntro = `document.documentElement.dataset.intro='seen'`
const sprite = [...new Set([...Object.values(techBrands), ...profile.socials.map((s) => s.icon)])]

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipIntro }} />
      <BrandSprite names={sprite} />
      <SiteHeader
        base="/"
        brand={<HeaderBrand base="/" />}
        nav={<HeaderNav base="/" />}
        actions={
          <Link href="/#contact" className="btn btn-ink hidden min-h-10 px-4 text-sm sm:inline-flex">
            <Swap>Start a project</Swap>
          </Link>
        }
      />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter base="/" />
      <RevealObserver />
    </>
  )
}
