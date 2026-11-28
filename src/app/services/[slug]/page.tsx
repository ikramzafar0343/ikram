import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { profile } from '@/content/profile'
import { serviceBySlug, serviceHref, servicePages } from '@/content/services'
import { FaqList } from '@/features/service-page/FaqList'
import { JsonLd } from '@/features/service-page/JsonLd'
import { Ribbon } from '@/features/service-page/Ribbon'
import { OtherServices } from '@/features/service-page/OtherServices'
import { RelatedWork } from '@/features/service-page/RelatedWork'
import { serviceArt } from '@/features/service-page/serviceArt'
import { ServiceCta } from '@/features/service-page/ServiceCta'
import { ServiceDeliverables } from '@/features/service-page/ServiceDeliverables'
import { ServiceFacts } from '@/features/service-page/ServiceFacts'
import { ServiceHero } from '@/features/service-page/ServiceHero'
import { DashboardShowcase } from '@/features/service-page/DashboardShowcase'
import { HeroArt } from '@/features/service-page/HeroArt'
import { Journey } from '@/features/service-page/Journey'
import { StoryWindows } from '@/features/service-page/StoryWindows'
import { WorkWithMe } from '@/features/service-page/WorkWithMe'
import { symbols } from '@/features/services/symbols'
import { pageMetadata, personRef, webPageLd } from '../seo'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => servicePages.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = serviceBySlug((await params).slug)
  return s ? pageMetadata(s.title, s.description, serviceHref(s)) : {}
}

export default async function ServicePageRoute({ params }: Params) {
  const s = serviceBySlug((await params).slug)
  if (!s) notFound()
  const path = serviceHref(s)
  const url = `${profile.siteUrl}${path}`
  const next = servicePages[(servicePages.indexOf(s) + 1) % servicePages.length] ?? s
  return (
    <>
      <ServiceHero
        crumbs={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services/' },
          { name: s.name, href: path },
        ]}
        eyebrow={`Service — ${s.name}`}
        title={s.h1}
        answer={s.answer}
        art={<HeroArt art={serviceArt[s.key]} cards={s.showcase.hero} />}
        pill={symbols[s.key]}
      />
      <ServiceFacts glance={s.glance} />
      <ServiceDeliverables items={s.deliverables} />
      <Journey steps={s.showcase.journey} />
      <StoryWindows story={s.showcase.story} stack={s.stack} />
      <DashboardShowcase data={s.showcase.dashboard} />
      <WorkWithMe request={s.showcase.request} next={{ name: next.name, href: serviceHref(next) }} />
      <RelatedWork slugs={s.related} />
      <section id="faq" aria-labelledby="faq-title" className="shell relative overflow-x-clip py-20 sm:py-28">
        <Ribbon variant="hook" width={26} className="absolute -right-6 top-10 w-56 max-sm:hidden sm:w-72" />
        <p className="eyebrow mb-6 flex items-center gap-3" data-reveal>
          <span className="inline-block h-px w-8 bg-current" aria-hidden />
          05 / FAQ
        </p>
        <h2 id="faq-title" className="title-xl mb-12" data-reveal>
          Common questions.
        </h2>
        <FaqList faqs={s.faqs} id={`${url}#faq`} />
      </section>
      <OtherServices current={s.slug} index="06" />
      <ServiceCta line="Let's build it properly." />
      <JsonLd data={webPageLd(path, s.title, s.description)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${url}#service`,
          name: s.h1,
          serviceType: s.serviceType,
          description: s.answer,
          url,
          provider: personRef,
          areaServed: { '@type': 'Place', name: 'Worldwide' },
          availableChannel: { '@type': 'ServiceChannel', serviceUrl: `${profile.siteUrl}/#contact` },
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${s.name} deliverables`,
            itemListElement: s.deliverables.map((d) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: d.title, description: d.text } })),
          },
        }}
      />
    </>
  )
}
