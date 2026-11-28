import type { CSSProperties } from 'react'
import type { DashPanels, MainChart } from '@/content/services/types'
import { deliverableIcons } from './deliverableIcons'
import { Area, Bars, Panel, Pill } from './dashWidgets'

type Web = Extract<DashPanels, { kind: 'web' }>
type Commerce = Extract<DashPanels, { kind: 'commerce' }>

/** SaaS: MRR area chart, cohort retention grid and a customer table. */
export function WebPanels({ p, main }: { p: Web; main: MainChart }) {
  return (
    <>
      <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Panel title={main.label} meta="USD, thousands">
          <Area main={main} />
        </Panel>
        <Panel title="Cohort retention" meta="weeks 0–5">
          <div className="grid gap-1">
            {p.retention.map((row, r) => (
              <div key={r} className="grid grid-cols-[2.4rem_repeat(6,minmax(0,1fr))] items-center gap-1">
                <span className="font-mono text-[0.55rem] text-night-muted">C{r + 1}</span>
                {row.map((v, c) => (
                  <span key={c} className="cell grid h-6 place-items-center rounded-[4px] font-mono text-[0.55rem]" style={{ background: `rgba(255,255,255,${Math.max(0.55, v / 100)})`, color: '#0a0a0a', '--c': `${(r + c) * 50}ms` } as CSSProperties}>
                    {v}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Panel>
      </div>
      <Panel title="Recent customers" meta="4 of 312" className="mt-2.5">
        <table className="w-full text-left text-sm">
          <thead className="font-mono text-[0.6rem] uppercase tracking-wider text-night-muted">
            <tr>
              <th className="pb-2 font-normal">Customer</th>
              <th className="pb-2 font-normal">Plan</th>
              <th className="pb-2 text-right font-normal">MRR</th>
              <th className="pb-2 text-right font-normal max-sm:hidden">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-night-line">
            {p.customers.map(([n, plan, mrr, st]) => (
              <tr key={n}>
                <td className="py-2.5">
                  <span className="mr-2 inline-grid size-6 place-items-center rounded-full bg-night-3 text-[0.55rem] font-bold">{n.charAt(0)}</span>
                  {n}
                </td>
                <td>
                  <Pill>{plan}</Pill>
                </td>
                <td className="text-right font-mono text-xs">{mrr}</td>
                <td className="text-right max-sm:hidden">
                  <Pill solid={st === 'Active'}>{st}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  )
}

/** Store: conversion funnel, revenue columns, top products and latest orders. */
export function CommercePanels({ p, main }: { p: Commerce; main: MainChart }) {
  return (
    <>
      <div className="grid gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Panel title="Sales funnel" meta="% of visits">
          <ol className="space-y-2.5">
            {p.funnel.map(([stage, v], i) => (
              <li key={stage}>
                <div className="flex justify-between text-xs">
                  <span className="text-night-muted">{stage}</span>
                  <span className="font-mono">{v}%</span>
                </div>
                <span className="mt-1 block h-2.5 overflow-hidden rounded-full bg-night-3">
                  <span className="funnel block h-full origin-left rounded-full bg-paper" style={{ width: `${Math.max(6, Math.sqrt(v / 100) * 100)}%`, '--c': `${i * 120}ms` } as CSSProperties} />
                </span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel title={main.label} meta="USD, thousands">
          <div className="pb-5">
            <Bars main={main} />
          </div>
        </Panel>
      </div>
      <div className="mt-2.5 grid gap-2.5 lg:grid-cols-2">
        <Panel title="Top products">
          <ul className="space-y-3">
            {p.products.map(([name, sold, rev, icon]) => (
              <li key={name} className="flex items-center gap-3 text-sm">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-night-3 p-2" data-draw>
                  {deliverableIcons[icon]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{name}</span>
                  <span className="text-xs text-night-muted">{sold}</span>
                </span>
                <span className="font-mono text-xs">{rev}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Latest orders">
          <ul className="divide-y divide-night-line text-sm">
            {p.orders.map(([id, who, total, st]) => (
              <li key={id} className="flex items-center gap-3 py-2.5">
                <span className="font-mono text-xs text-night-muted">{id}</span>
                <span className="min-w-0 flex-1 truncate">{who}</span>
                <span className="font-mono text-xs">{total}</span>
                <Pill solid={st === 'Paid'}>{st}</Pill>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  )
}
