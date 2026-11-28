'use client'

import { useState } from 'react'
import type { Category } from '@/content/projects'

type Props = { categories: readonly Category[]; total: number }

/** Category chips. Filtering itself is pure CSS keyed off #work-list[data-filter]. */
export function WorkFilter({ categories, total }: Props) {
  const [active, setActive] = useState<Category | 'All'>('All')
  const pick = (c: Category | 'All') => {
    setActive(c)
    const list = document.getElementById('work-list')
    if (!list) return
    if (c === 'All') delete list.dataset.filter
    else list.dataset.filter = c
  }
  const options: Array<Category | 'All'> = ['All', ...categories]
  return (
    <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {options.map((c) => (
        <button
          key={c}
          type="button"
          aria-pressed={active === c}
          onClick={() => pick(c)}
          className="min-h-11 shrink-0 rounded-full border border-line px-5 text-sm font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
        >
          {c}
          {c === 'All' ? <span className="ml-1.5 font-mono text-xs opacity-60">{total}</span> : null}
        </button>
      ))}
    </div>
  )
}
