import type { CSSProperties } from 'react'
import type { DashPanels, MainChart } from '@/content/services/types'
import { Area, Bars, Panel } from './dashWidgets'

type Hosting = Extract<DashPanels, { kind: 'hosting' }>
type Ai = Extract<DashPanels, { kind: 'ai' }>

function Ring({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <svg viewBox="0 0 44 44" className="mx-auto size-12 -rotate-90" aria-hidden>
        <circle cx="22" cy="22" r="18" fill="none" stroke="var(--color-night-3)" strokeWidth="4" />
        <circle cx="22" cy="22" r="18" fill="none" stroke="var(--color-paper)" strokeWidth="4" strokeLinecap="round" pathLength={100} className="ring" style={{ '--v': value } as CSSProperties} />
      </svg>
      <p className="mt-1 font-mono text-[0.6rem] text-night-muted">
        {label} <span className="text-paper">{value}%</span>
      </p>
    </div>
  )
}

const STEPS = ['Order', 'Provision', 'DNS / SSL', 'Active']

/** Hosting: node health rings, services by plan, provisioning queue and a live log feed. */
export function HostingPanels({ p, main }: { p: Hosting; main: MainChart }) {
  const total = p.plans.reduce((a, [, n]) => a + n, 0)
  const offsets = p.plans.map((_, i) => p.plans.slice(0, i).reduce((a, [, n]) => a + (n / total) * 100, 0))
  return (
    <>
      <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Panel title="Nodes" meta={`${p.nodes.length} online`}>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {p.nodes.map(([name, cpu, ram, disk]) => (
              <div key={name} className="rounded-lg border border-night-line p-3">
                <p className="flex items-center gap-2 font-mono text-xs">
                  <span className="dot-live text-paper" aria-hidden />
                  {name}
                </p>
                <div className="mt-3 grid gap-2">
                  <Ring value={cpu} label="CPU" />
                  <div className="grid grid-cols-2 gap-1">
                    <Ring value={ram} label="RAM" />
                    <Ring value={disk} label="Disk" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Services by plan" meta={total.toLocaleString('en-US')}>
          <div className="flex items-center gap-5">
            <svg viewBox="0 0 44 44" className="size-32 shrink-0 -rotate-90" aria-hidden>
              {p.plans.map(([plan, n], i) => {
                const share = (n / total) * 100
                return <circle key={plan} cx="22" cy="22" r="16" fill="none" stroke="var(--color-paper)" strokeOpacity={1 - i * 0.24} strokeWidth="7" pathLength={100} strokeDasharray={`${Math.max(0, share - 1)} ${100 - share + 1}`} strokeDashoffset={-(offsets[i] ?? 0)} className="donut" />
              })}
            </svg>
            <ul className="space-y-2 text-xs">
              {p.plans.map(([plan, n], i) => (
                <li key={plan} className="flex items-center gap-2">
                  <span className="size-2.5 rounded-sm bg-paper" style={{ opacity: 1 - i * 0.24 }} />
                  <span className="text-night-muted">{plan}</span>
                  <span className="font-mono">{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Provisioning queue">
          <ul className="space-y-4">
            {p.queue.map(([svc, step]) => (
              <li key={svc}>
                <p className="truncate text-xs">{svc}</p>
                <div className="mt-2 flex items-center gap-1" role="img" aria-label={`Step ${step + 1} of 4: ${STEPS[step] ?? ''}`}>
                  {STEPS.map((s, i) => (
                    <span key={s} className={`h-1.5 flex-1 rounded-full ${i <= step ? 'bg-paper' : 'bg-night-3'} ${i === step ? 'q-now' : ''}`} />
                  ))}
                </div>
                <p className="mt-1 font-mono text-[0.6rem] text-night-muted">{STEPS[step]}</p>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title={main.label}>
          <div className="pb-5">
            <Bars main={main} />
          </div>
        </Panel>
        <Panel title="Live log" meta="tail -f">
          <div className="logs relative h-44 overflow-hidden font-mono text-[0.6rem] leading-6 text-night-muted">
            <ul className="log-roll">
              {[...p.logs, ...p.logs].map((l, i) => (
                <li key={i} className="truncate" aria-hidden={i >= p.logs.length || undefined}>
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>
    </>
  )
}

/** AI: a sample answer with sources, question volume, top intents and an eval grid. */
export function AiPanels({ p, main }: { p: Ai; main: MainChart }) {
  const passed = [...p.evals].filter((c) => c === 'p').length
  return (
    <>
      <div className="grid gap-2.5 lg:grid-cols-2">
        <Panel title="Latest conversation" meta={`confidence ${Math.round(p.convo.confidence * 100)}%`}>
          <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-night-3 px-3.5 py-2.5 text-sm">{p.convo.q}</p>
          <p className="mt-3 max-w-[90%] rounded-2xl rounded-bl-sm border border-night-line px-3.5 py-2.5 text-sm text-night-muted">{p.convo.a}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {p.convo.sources.map((s, i) => (
              <span key={s} className="rounded-full border border-night-line px-2 py-0.5 font-mono text-[0.6rem] text-night-muted">
                [{i + 1}] {s}
              </span>
            ))}
          </div>
          <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-night-3" aria-hidden>
            <span className="funnel block h-full origin-left rounded-full bg-paper" style={{ width: `${p.convo.confidence * 100}%` }} />
          </span>
        </Panel>
        <Panel title={main.label}>
          <Area main={main} />
        </Panel>
      </div>
      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-2">
        <Panel title="Top intents" meta="share of questions">
          <ul className="space-y-2.5">
            {p.intents.map(([intent, share], i) => (
              <li key={intent} className="grid grid-cols-[7rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-xs">
                <span className="text-night-muted">{intent}</span>
                <span className="block h-2 overflow-hidden rounded-full bg-night-3">
                  <span className="funnel block h-full origin-left rounded-full bg-paper" style={{ width: `${share * 2.4}%`, '--c': `${i * 100}ms` } as CSSProperties} />
                </span>
                <span className="text-right font-mono">{share}%</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Eval run" meta={`${passed} / ${p.evals.length} passed`}>
          <div className="grid grid-cols-[repeat(10,minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(25,minmax(0,1fr))]" role="img" aria-label={`${passed} of ${p.evals.length} test questions passed`}>
            {[...p.evals].map((c, i) => (
              <span key={i} className={`eval grid aspect-square place-items-center rounded-[4px] text-[0.55rem] ${c === 'p' ? 'bg-paper' : 'border border-paper text-paper'}`} style={{ '--c': `${i * 18}ms` } as CSSProperties}>
                {c === 'p' ? '' : '×'}
              </span>
            ))}
          </div>
          <div className="mt-4 flex gap-4 font-mono text-[0.6rem] text-night-muted">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px] bg-paper" /> Pass
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px] border border-paper" /> Fail
            </span>
            <span className="ml-auto">core-50 · 2 min ago</span>
          </div>
        </Panel>
      </div>
    </>
  )
}
