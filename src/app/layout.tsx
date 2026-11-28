import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { profile } from '@/content/profile'
import { SmoothScroll } from '@/shared/ui/SmoothScroll'
import { nourd } from './fonts'
import './globals.css'

const title = `${profile.name} — ${profile.role}`
const description = `${profile.pitch} Full stack developer in ${profile.location}.`

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title, description, images: ['/images/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/images/og.png'] },
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

// Runs before paint: marks JS as available and skips the intro if it was already seen this session.
// suppressHydrationWarning on <html> covers only these two pre-paint attributes.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{if(sessionStorage.getItem('iz-intro')==='seen'){d.dataset.intro='seen'}}catch(e){d.dataset.intro='seen'}})();`

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${profile.siteUrl}/#person`,
  name: profile.name,
  jobTitle: profile.role,
  url: profile.siteUrl,
  address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
  sameAs: profile.socials.filter((s) => s.label !== 'WhatsApp').map((s) => s.href),
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={nourd.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
        <SmoothScroll />
      </body>
    </html>
  )
}
