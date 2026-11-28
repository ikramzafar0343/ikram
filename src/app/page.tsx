import { Console } from '@/features/console/Console'
import { bootChecks, consoleData } from '@/features/console/consoleData'
import { ContactSection } from '@/features/contact/ContactSection'
import { Experience } from '@/features/experience/Experience'
import { SiteFooter } from '@/features/footer/SiteFooter'
import { Hero } from '@/features/hero/Hero'
import { HeaderBrand } from '@/features/nav/HeaderBrand'
import { HeaderNav } from '@/features/nav/HeaderNav'
import { SiteHeader } from '@/features/nav/SiteHeader'
import { PortraitSection } from '@/features/portrait/PortraitSection'
import { Process } from '@/features/process/Process'
import { Services } from '@/features/services/Services'
import { StackMarquee } from '@/features/stack/StackMarquee'
import { Work } from '@/features/work/Work'
import { ConsoleButton } from '@/shared/ui/ConsoleButton'
import { RevealObserver } from '@/shared/ui/RevealObserver'
import { BrandSprite } from '@/shared/ui/BrandMark'
import { stack } from '@/content/career'
import { profile } from '@/content/profile'

export default function HomePage() {
  return (
    <>
      <BrandSprite names={[...stack, ...profile.socials.map((s) => s.icon)]} />
      <Console data={consoleData} checks={bootChecks} />
      <SiteHeader brand={<HeaderBrand />} nav={<HeaderNav />} actions={<span className="hidden sm:inline-flex"><ConsoleButton label="Terminal" compact /></span>} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <StackMarquee />
        <Services />
        <Work />
        <Process />
        <Experience />
        <PortraitSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <RevealObserver />
    </>
  )
}
