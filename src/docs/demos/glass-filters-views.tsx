import { useState } from 'react'

import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Task = { name: string; owner: string; hours: number; done: boolean }

const tasks: Task[] = [
  { name: 'Book the ferry to Naxos', owner: 'Mateo', hours: 1, done: true },
  { name: 'Compare the four hostels', owner: 'Amara', hours: 3, done: false },
  { name: 'Renew two passports', owner: 'Yuki', hours: 6, done: false },
  { name: 'Ask Lena about the boat', owner: 'Amara', hours: 1, done: false },
  { name: 'Pack the first aid kit', owner: 'Mateo', hours: 2, done: false },
]

const fields: GlassFilterField<Task>[] = [
  { id: 'name', label: 'Task' },
  { id: 'owner', label: 'Owner', type: 'options', options: ['Amara', 'Mateo', 'Yuki'].map((name) => ({ value: name, label: name })) },
  { id: 'hours', label: 'Hours', type: 'number', format: { style: 'unit', unit: 'hour' } },
  { id: 'done', label: 'Done', type: 'boolean' },
]

const views = {
  all: [],
  open: [{ field: 'done', operator: 'is', value: false }],
  amara: [
    { field: 'owner', operator: 'is', value: ['Amara'] },
    { field: 'hours', operator: 'under', value: 3 },
  ],
} satisfies Record<string, GlassFilter[]>
const names = Object.keys(views) as (keyof typeof views)[]

// A view is a list of conditions, kept as plain data: press one and its chips come. Change a chip, and
// no view is chosen any more, until the conditions are those of one again.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>(views.open)
  const shown = applyFilters(tasks, filters, fields)
  const view = names.find((name) => JSON.stringify(views[name]) === JSON.stringify(filters)) ?? null
  return (
    <div className="flex min-h-[26rem] w-full max-w-lg flex-col items-start gap-4">
      <GlassTabs
        aria-label="View"
        value={view}
        onValueChange={(name) => setFilters(views[name])}
        options={[
          { value: 'all', label: 'All' },
          { value: 'open', label: 'Open' },
          { value: 'amara', label: 'Amara, short' },
        ]}
      />
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} />
      <GlassPanel className="w-full px-4 text-[15px]">
        {shown.length === 0 && <GlassEmptyState size="sm" kind="search" title="No task fits" />}
        <ul className="divide-y divide-current/15">
          {shown.map(({ name, owner, hours, done }) => (
            <li key={name} className="flex min-h-11 items-center justify-between gap-4 py-2">
              <span className={done ? 'line-through opacity-70' : ''}>{name}</span>
              <span className="shrink-0 text-sm tabular-nums opacity-70">
                {owner}, {hours} h
              </span>
            </li>
          ))}
        </ul>
      </GlassPanel>
    </div>
  )
}
