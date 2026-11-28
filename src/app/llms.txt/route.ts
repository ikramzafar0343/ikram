import { profile } from '@/content/profile'
import { shownProjects } from '@/content/projects'
import { generalFaqs, serviceHref, servicePages, servicesIndex } from '@/content/services'

export const dynamic = 'force-static'

/** Plain-text site summary for AI assistants and answer engines (llmstxt.org format), built from the same content as the pages. */
export function GET() {
  const u = profile.siteUrl
  const body = [
    `# ${profile.name}`,
    '',
    `> ${profile.role} in ${profile.location}. ${servicesIndex.answer}`,
    '',
    '## Services',
    ...servicePages.map((s) => `- [${s.h1}](${u}${serviceHref(s)}): ${s.description}`),
    '',
    '## Live work',
    ...shownProjects.map((p) => `- [${p.name}](${p.url}): ${p.line}`),
    '',
    '## About',
    ...generalFaqs.map((f) => `- ${f.q} ${f.a}`),
    '',
    '## Contact',
    `- [Start a project](${u}/#contact)`,
    `- [All services](${u}/services/)`,
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
