import { generalFaqs, serviceHref, servicePages, servicesIndex } from '@/content/services'
import { profile } from '@/content/profile'
import { FaqList } from '@/features/service-page/FaqList'
import { JsonLd } from '@/features/service-page/JsonLd'
import { Ribbon } from '@/features/service-page/Ribbon'
import { OtherServices } from '@/features/service-page/OtherServices'
import { ServiceCta } from '@/features/service-page/ServiceCta'
import { ServiceHero } from '@/features/service-page/ServiceHero'
import { pageMetadata, personRef, webPageLd } from './seo'

const PATH = '/services/'

export const metadata = pageMetadata(servicesIndex.title, servicesIndex.description, PATH)

export default function ServicesHubPage() {
  const faqs = [...generalFaqs, ...servicePages.map((s) => s.faqs[0]).filter((f) => f !== undefined)]
  return (
    <>
      <ServiceHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Services', href: PATH }]}
        eyebrow={`${profile.role} — Services`}
        title="Full stack development services."
        answer={servicesIndex.answer}
      />
      <OtherServices heading="Pick a service." index="01" />
      <section id="faq" aria-labelledby="faq-title" className="shell relative overflow-x-clip py-20 sm:py-28">
        <Ribbon variant="hook" width={26} className="absolute -right-6 top-10 w-56 max-sm:hidden sm:w-72" />
        <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
          <span className="inline-block h-px w-8 bg-current" aria-hidden />
          02 / FAQ
        </p>
        <h2 id="faq-title" className="title-xl mb-12" data-reveal>
          Questions, answered.
        </h2>
        <FaqList faqs={faqs} id={`${profile.siteUrl}${PATH}#faq`} />
      </section>
      <ServiceCta line="Have a project in mind?" />
      <JsonLd data={webPageLd(PATH, servicesIndex.title, servicesIndex.description)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Services by Ikram Zafar',
          itemListElement: servicePages.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Service', name: s.h1, url: `${profile.siteUrl}${serviceHref(s)}`, provider: personRef },
          })),
        }}
      />
    </>
  )
}
