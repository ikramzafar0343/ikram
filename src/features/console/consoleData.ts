import { roles } from '@/content/career'
import { profile } from '@/content/profile'
import { shownProjects } from '@/content/projects'
import type { ConsoleData } from './commands'

/** Built on the server so the console's content ships as props, not as bundled modules. */
export const consoleData: ConsoleData = {
  about: [
    `${profile.name} — ${profile.role}, ${profile.location}.`,
    profile.pitch,
    'Now: Full Stack Developer at MdmHost and Director at GreenTech Agency.',
  ],
  projects: shownProjects.map(({ slug, name, url, line }) => ({ slug, name, url, line })),
  experience: roles.map(({ company, role, period }) => ({ company, role, period })),
  skills: 'React · Next.js · TypeScript · Node.js · Python · Django · FastAPI · Flutter · Swift · PostgreSQL · MongoDB · WHMCS · cPanel · Linux',
  email: profile.email,
  whatsapp: profile.whatsapp,
  cv: profile.cv,
}

export const bootChecks: ReadonlyArray<readonly [string, string]> = [
  ['role', 'Full stack developer · Lahore'],
  ['shipped', `${shownProjects.length} live sites`],
  ['now', 'MdmHost · GreenTech Agency (Director)'],
  ['stack', 'Next.js · Node · Django · Flutter · Swift'],
  ['status', 'open to new projects'],
]
