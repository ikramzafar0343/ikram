import type { Metadata } from 'next'
import { profile } from '@/content/profile'

/** Per-page metadata with a self-referencing canonical and matching social cards. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', url: path, title, description, siteName: profile.name, images: ['/images/og.png'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/og.png'] },
  }
}

export const personRef = { '@type': 'Person', '@id': `${profile.siteUrl}/#person`, name: profile.name, url: `${profile.siteUrl}/` }

/** WebPage node with speakable pointing at the H1 and the answer-first summary. */
export const webPageLd = (path: string, title: string, description: string) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${profile.siteUrl}${path}#webpage`,
  url: `${profile.siteUrl}${path}`,
  name: title,
  description,
  inLanguage: 'en',
  isPartOf: { '@type': 'WebSite', '@id': `${profile.siteUrl}/#website`, url: `${profile.siteUrl}/`, name: profile.name },
  about: personRef,
  speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#page-title', '#summary'] },
})
