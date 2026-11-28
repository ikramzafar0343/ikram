import type { MetadataRoute } from 'next'
import { profile } from '@/content/profile'
import { serviceHref, servicePages } from '@/content/services'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${profile.siteUrl}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${profile.siteUrl}/services/`, changeFrequency: 'monthly', priority: 0.9 },
    ...servicePages.map((s) => ({ url: `${profile.siteUrl}${serviceHref(s)}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ]
}
