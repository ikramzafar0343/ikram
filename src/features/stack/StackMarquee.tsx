import type { CSSProperties } from 'react'
import { stack } from '@/content/career'
import { brandIcons } from '@/shared/ui/brandIcons'
import { BrandMark } from '@/shared/ui/BrandMark'

const labels: Record<string, string> = {
  react: 'React', nextdotjs: 'Next.js', typescript: 'TypeScript', nodedotjs: 'Node.js', python: 'Python', django: 'Django', fastapi: 'FastAPI',
  flutter: 'Flutter', swift: 'Swift', postgresql: 'PostgreSQL', mongodb: 'MongoDB', tailwindcss: 'Tailwind', stripe: 'Stripe', docker: 'Docker',
  php: 'PHP', cpanel: 'cPanel', linux: 'Linux', nginx: 'Nginx', vercel: 'Vercel', shopify: 'Shopify',
}

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {stack.filter((s) => s in brandIcons).map((name) => (
        <li key={name} className="group flex items-center gap-3 px-7 text-muted transition-colors hover:text-ink sm:px-10">
          <BrandMark name={name} size={26} className="transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
          <span className="text-lg font-semibold tracking-[-0.02em] sm:text-xl">{labels[name]}</span>
        </li>
      ))}
    </ul>
  )
}

/** Real stack logos (monochrome) on a slow infinite band that pauses on hover. */
export function StackMarquee() {
  return (
    <section aria-label="Tech stack" className="marquee relative overflow-hidden border-y border-line py-6 sm:py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" aria-hidden />
      <p className="sr-only">Works with {stack.map((s) => labels[s]).join(', ')}.</p>
      <div className="marquee-track" style={{ '--dur': '55s' } as CSSProperties}>
        <Row hidden />
        <Row hidden />
      </div>
    </section>
  )
}
