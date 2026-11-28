import { categories, host, shownProjects, type Project } from '@/content/projects'
import { SectionHead } from '@/shared/ui/SectionHead'
import { Swap } from '@/shared/ui/Swap'
import { ArrowUpRight } from '@/shared/ui/icons'
import { TechIcon } from '@/shared/ui/TechIcon'
import { filterIcons } from './filterIcons'
import { Devices } from './Devices'
import { WorkFilter } from './WorkFilter'

function LiveButton({ project, small }: { project: Project; small?: boolean }) {
  return (
    <a href={project.url} target="_blank" rel="noopener noreferrer" className={small ? 'btn btn-ink min-h-11 px-4 text-sm' : 'btn btn-ink'}>
      <Swap>Live demo</Swap> <ArrowUpRight size={16} className="btn-icon" />
      <span className="sr-only">{project.name} (opens in a new tab)</span>
    </a>
  )
}

function Meta({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-full bg-ink font-semibold text-paper" aria-hidden>
        {project.name.charAt(0)}
      </span>
      <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
      <span className="chip">{project.category}</span>
    </div>
  )
}

function Feature({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <li data-cat={project.category} className="group grid items-center gap-10 border-t border-line py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Devices project={project} large />
      </div>
      <div className="lg:col-span-5" data-reveal="blur">
        <Meta project={project} index={index} />
        <h3 className="mt-6 text-[clamp(2.4rem,4.6vw,4.25rem)]">{project.name}</h3>
        <p className="mt-4 max-w-sm text-lg text-ink-2">{project.line}</p>
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Built with">
          {project.stack.map((s) => (
            <li key={s} className="chip gap-1.5 normal-case tracking-normal">
              <TechIcon name={s} />
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <LiveButton project={project} />
          <span className="font-mono text-xs text-muted">{host(project.url)}</span>
        </div>
      </div>
    </li>
  )
}

function Card({ project, index }: { project: Project; index: number }) {
  return (
    <li data-cat={project.category} className="group flex flex-col rounded-[1.75rem] bg-paper-2 p-4 sm:p-6">
      <Devices project={project} />
      <div className="mt-6 flex flex-1 flex-col" data-reveal>
        <Meta project={project} index={index} />
        <h3 className="mt-4 text-3xl">{project.name}</h3>
        <p className="mt-2 text-ink-2">{project.line}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
          <span className="font-mono text-xs text-muted">{host(project.url)}</span>
          <LiveButton project={project} small />
        </div>
      </div>
    </li>
  )
}

export function Work() {
  const featured = shownProjects.slice(0, 4)
  const rest = shownProjects.slice(4)
  return (
    <section id="work" aria-labelledby="work-title" className="bg-paper py-24 sm:py-32">
      <SectionHead index="03" label="Selected work" id="work-title" title="Live, in production." aside={<p>{shownProjects.length} sites I designed and built. Every one is a click away.</p>} />
      <div className="shell">
        <WorkFilter categories={categories} total={shownProjects.length} icons={filterIcons} />
        <div id="work-list" className="mt-10">
          <ol>
            {featured.map((p, i) => (
              <Feature key={p.slug} project={p} index={i} />
            ))}
          </ol>
          <ol className="mt-10 grid gap-4 border-t border-line pt-14 md:grid-cols-2">
            {rest.map((p, i) => (
              <Card key={p.slug} project={p} index={i + featured.length} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
