import type { ReactNode } from 'react'
import type { ServiceKey } from '@/content/career'
import { AiArt, CommerceArt, HostingArt } from '@/features/services/illustrations'
import { FeaturedIllustration } from '@/features/services/symbols'

/** The same animated illustration each service uses on the home page cards. */
export const serviceArt: Record<ServiceKey, ReactNode> = {
  web: <FeaturedIllustration />,
  commerce: <CommerceArt />,
  hosting: <HostingArt />,
  ai: <AiArt />,
}
