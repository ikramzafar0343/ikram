/** Data the console can print. Built on the server and passed in as props. */
export type ConsoleData = {
  about: readonly string[]
  projects: ReadonlyArray<{ slug: string; name: string; url: string; line: string }>
  experience: ReadonlyArray<{ company: string; role: string; period: string }>
  skills: string
  email: string
  whatsapp: string
  cv: string
}

export type Line = { kind: 'in' | 'out' | 'muted' | 'error'; text: string; href?: string }

export type Result = {
  lines: Line[]
  action?: { type: 'clear' } | { type: 'launch' } | { type: 'open'; url: string } | { type: 'copy'; text: string } | { type: 'download'; url: string } | { type: 'scroll'; hash: string }
}

export const COMMANDS = ['help', 'about', 'work', 'open', 'experience', 'skills', 'contact', 'email', 'cv', 'whoami', 'date', 'clear', 'exit'] as const

const help: Line[] = [
  { kind: 'out', text: 'help         this list' },
  { kind: 'out', text: 'about        who I am' },
  { kind: 'out', text: 'work         live projects' },
  { kind: 'out', text: 'open <name>  open a project, e.g. open mdmhost' },
  { kind: 'out', text: 'experience   where I work' },
  { kind: 'out', text: 'skills       the stack' },
  { kind: 'out', text: 'contact      email & WhatsApp   ·  email  copies my address' },
  { kind: 'out', text: 'cv           download my CV' },
  { kind: 'out', text: 'clear  ·  exit' },
]

export function run(raw: string, data: ConsoleData): Result {
  const [cmd = '', ...args] = raw.trim().toLowerCase().split(/\s+/)
  const out = (text: string, href?: string): Line => (href ? { kind: 'out', text, href } : { kind: 'out', text })
  switch (cmd) {
    case '':
      return { lines: [] }
    case 'help':
    case '?':
      return { lines: help }
    case 'about':
    case 'whoami':
      return { lines: data.about.map((t) => out(t)) }
    case 'work':
    case 'projects':
    case 'ls':
      return {
        lines: [
          ...data.projects.map((p) => out(`${p.slug.padEnd(12)} ${p.name} — ${p.line}`, p.url)),
          { kind: 'muted', text: 'Tip: open <name> launches it in a new tab.' },
        ],
      }
    case 'open': {
      const name = args.join(' ')
      const p = data.projects.find((x) => x.slug === name || x.name.toLowerCase().startsWith(name))
      if (!name) return { lines: [{ kind: 'error', text: 'Usage: open <name>  (see: work)' }] }
      if (!p) return { lines: [{ kind: 'error', text: `No project called "${name}". Try: work` }] }
      return { lines: [out(`Opening ${p.name}…`, p.url)], action: { type: 'open', url: p.url } }
    }
    case 'experience':
      return { lines: data.experience.map((r) => out(`${r.period.padEnd(22)} ${r.role} · ${r.company}`)) }
    case 'skills':
    case 'stack':
      return { lines: [out(data.skills)] }
    case 'contact':
      return { lines: [out(`email     ${data.email}`, `mailto:${data.email}`), out('whatsapp  message me', data.whatsapp), out('form      scroll to contact')], action: { type: 'scroll', hash: '#contact' } }
    case 'email':
      return { lines: [out(`Copied ${data.email} to your clipboard.`)], action: { type: 'copy', text: data.email } }
    case 'cv':
      return { lines: [out('Downloading CV…')], action: { type: 'download', url: data.cv } }
    case 'date':
      return { lines: [out(new Date().toString())] }
    case 'clear':
    case 'cls':
      return { lines: [], action: { type: 'clear' } }
    case 'exit':
    case 'quit':
    case 'launch':
      return { lines: [], action: { type: 'launch' } }
    case 'sudo':
      return { lines: [{ kind: 'error', text: 'Nice try. Permission granted only to clients. ;)' }] }
    default:
      return { lines: [{ kind: 'error', text: `command not found: ${cmd}. Type help.` }] }
  }
}

export function complete(partial: string, data: ConsoleData): string {
  const value = partial.toLowerCase()
  if (value.startsWith('open ')) {
    const rest = value.slice(5)
    const hit = data.projects.find((p) => p.slug.startsWith(rest))
    return hit ? `open ${hit.slug}` : partial
  }
  const hit = COMMANDS.find((c) => c.startsWith(value))
  return hit ?? partial
}
