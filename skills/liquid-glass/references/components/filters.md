<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFilters

> Conditions that narrow a list, built one after another into a row that reads as a sentence: “Status is Open and Total is over $50”. Press a part of it to change it.

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Coins01Icon, Flag01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { useMemo, useState } from 'react'

import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField, type GlassFilterMatch } from '@/components/liquid-glass/glass-filters'

type Order = { id: string; customer: string; placed: string; status: 'Paid' | 'Due' | 'Late'; total: number }

const customers = ['Ana Beridze', 'Mateo Silva', 'Yuki Tanaka', 'Kwame Mensah', 'Ingrid Dahl', 'Farah Aziz', 'Leilani Kahale', 'Tomasz Nowak', 'Chidi Okafor', 'Lucía Ortega', 'Giorgi Lomidze', 'Mei Chen']
const orders: Order[] = Array.from({ length: 34 }, (_, i) => ({
  id: String(4134 - i),
  customer: customers[(i * 7) % customers.length],
  placed: new Date(Date.UTC(2026, 11, 22 - Math.floor(i / 2))).toISOString().slice(0, 10),
  status: (['Paid', 'Paid', 'Due', 'Paid', 'Late'] as const)[(i * 3) % 5],
  total: 24 + ((i * 137) % 860),
}))

const TONE = { Paid: 'green', Due: 'orange', Late: 'red' } as const
const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const columns: GlassDataTableColumn<Order>[] = [
  { accessor: 'customer', header: 'Customer', sortable: true, cell: ({ customer }) => <span className="font-medium">{customer}</span> },
  { accessor: 'placed', header: 'Placed', sortable: true, cell: ({ placed }) => day.format(new Date(placed)) },
  {
    accessor: 'status',
    header: 'Status',
    sortable: true,
    cell: ({ status }) => (
      <GlassChip size="sm" tone={TONE[status]} dot>
        {status}
      </GlassChip>
    ),
  },
  { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: ({ total }) => `$${total}.00` },
]

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer', icon: <HugeiconsIcon icon={UserIcon} /> },
  {
    id: 'status',
    label: 'Status',
    icon: <HugeiconsIcon icon={Flag01Icon} />,
    type: 'options',
    options: [
      { value: 'Paid', label: 'Paid' },
      { value: 'Due', label: 'Due' },
      { value: 'Late', label: 'Late' },
    ],
  },
  { id: 'placed', label: 'Placed', icon: <HugeiconsIcon icon={Calendar03Icon} />, type: 'date' },
  { id: 'total', label: 'Total', icon: <HugeiconsIcon icon={Coins01Icon} />, type: 'number', format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } },
]

// Press “is” or “Due, Late” in the chip to change it, or add another condition with + Filter: the rows
// follow as you write. The “and” between two of them turns to “or”. The rows are filtered here, with
// `applyFilters`, and handed to a Data Table.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'status', operator: 'is', value: ['Due', 'Late'] }])
  const [match, setMatch] = useState<GlassFilterMatch>('all')
  const shown = useMemo(() => applyFilters(orders, filters, fields, match), [filters, match])
  return (
    <div className="flex min-h-[29rem] w-full max-w-2xl flex-col gap-4">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} match={match} onMatchChange={setMatch} results={shown.length} total={orders.length} />
      <GlassDataTable aria-label="Orders" columns={columns} data={shown} pageSize={7} defaultSort={[{ id: 'placed', desc: true }]} empty={<GlassEmptyState size="sm" title="No order is like that" />} />
    </div>
  )
}
```

**Use it for**

- A list with many fields, where nobody knows beforehand which of them will be asked for.
- Conditions that belong together and can be kept: a view, a link to a list as it is now.

**Not for**

- Two or three fixed choices: use Chip, pressed or not.
- A word to look for in every column: the filter field of Data Table is enough.
- A whole form of settings that are always there: use Field in a Sheet.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/filters.json
```

The code on this page also uses Data Table and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/data-table.json
```

> What opens (its place, its focus, Escape and the ARIA) and the number field come from UI SDK's Popover, Menu and Number Input, so Filters needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

const fields: GlassFilterField<Order>[] = [
  { id: 'customer', label: 'Customer' },
  { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, { value: 'due', label: 'Due' }] },
  { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } },
  { id: 'placed', label: 'Placed', type: 'date' },
]

const [filters, setFilters] = useState<GlassFilter[]>([])
const shown = useMemo(() => applyFilters(orders, filters, fields), [orders, filters])

<GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={orders.length} />
<GlassDataTable columns={columns} data={shown} aria-label="Orders" />
```

Choose a field and its chip comes at once, with the pane open on it. What you write counts from the first letter, so the rows follow while the pane is still there. A condition that has no value yet is not told to you, and one that is left without a value goes again. Enter, Escape or a press outside shuts the pane.

In a chip the operator opens a menu and the value opens the pane. A value stays when the operator changes, wherever it still fits; where the new operator wants another one and the pane is shut without it, the condition is what it was. The word between two chips turns “and” into “or” for all of them: hand `match` to `applyFilters` as its last argument.

## Examples

### Views

```tsx
'use client'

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
```

The value is plain data, so a view is only a list of conditions, and one can be kept as JSON or in the address of the page. New objects on every render are fine: a chip is known again by what it says.

### What a field can say

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

type Guest = { name: string; from: string; arrives: string; nights: number }

const guests: Guest[] = [
  { name: 'Ana Beridze', from: 'Tbilisi', arrives: '2026-12-27', nights: 3 },
  { name: 'Kofi Mensah', from: 'Accra', arrives: '2026-12-28', nights: 7 },
  { name: 'Priya Nair', from: 'Kochi', arrives: '2026-12-30', nights: 2 },
  { name: 'Omar Haddad', from: 'Amman', arrives: '2027-01-02', nights: 5 },
]
const cities = ['Accra', 'Amman', 'Bogotá', 'Kochi', 'Lagos', 'Lisbon', 'Osaka', 'Porto', 'Tbilisi', 'Zürich']

const fields: GlassFilterField<Guest>[] = [
  // Options with pictures.
  { id: 'name', label: 'Guest', type: 'options', options: guests.map(({ name }) => ({ value: name, label: name, icon: <GlassAvatar size="xs" name={name} aria-hidden /> })) },
  // More than eight: there is a search field over them.
  { id: 'from', label: 'From', type: 'options', operators: ['is', 'is-not'], options: cities.map((city) => ({ value: city, label: city })) },
  // A value that no field of the row has.
  { id: 'leaves', label: 'Leaves', type: 'date', operators: ['before', 'after', 'between'], accessor: ({ arrives, nights }) => new Date(Date.parse(arrives) + nights * 864e5) },
  // One way to compare: it is a word in the chip, and there is no menu for it.
  { id: 'nights', label: 'Stays', type: 'number', operators: ['over'], format: { style: 'unit', unit: 'day', unitDisplay: 'long' } },
]

// Each field says how it is compared. Press + Filter and take “From”: past eight options there is a
// search field. “Leaves” is counted from two fields of the row. Under it is what you are given: keep
// it, put it in the address of the page, or send it to your server.
export default function Demo() {
  const [filters, setFilters] = useState<GlassFilter[]>([{ field: 'leaves', operator: 'after', value: '2026-12-31' }])
  const shown = applyFilters(guests, filters, fields)
  return (
    <div className="flex min-h-[28rem] w-full max-w-lg flex-col gap-4 text-neutral-900 dark:text-white">
      <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={guests.length} />
      <p className="text-[15px] leading-6">{shown.map(({ name }) => name).join(', ') || 'Nobody'}</p>
      <GlassCodeBlock size="sm" lang="json" label="What you are given" code={filters.map((filter) => JSON.stringify(filter)).join('\n') || '[]'} />
    </div>
  )
}
```

This example also uses Avatar and Code Block:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/avatar.json https://liquidglasskit.vercel.app/r/code-block.json
```

`operators` says how a field is compared, the first one first; with only one it is a word in the chip and has no menu. `accessor` compares something the row has no field for. Options take icons and avatars, and past eight a search field stands over them.

On your server, leave `applyFilters` out and send the value. In it a text is a string, a number a number, a day `"2026-12-24"`, options a list of their values, yes or no `true` or `false`, `between` its two ends, and `empty` and `not-empty` have `null`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fields` | `GlassFilterField<Row>[]` | — | What can be looked at (below). |
| `value / defaultValue / onValueChange` | `{ field, operator, value }[]` | `[]` | The conditions. You are told of those that are whole, on every change. |
| `match / defaultMatch / onMatchChange` | `'all' \| 'any'` | `'all'` | Whether a row must pass every condition or one of them. |
| `results` | `number` | — | How many rows are left. It stands at the end of the row and is read out as it changes. |
| `total` | `number` | — | Out of how many. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 28, 32 or 40 px tall: the button, the chips and the words. |
| `disabled` | `boolean` | `false` | Nothing in it can be pressed. |
| `labels` | `Partial<GlassFiltersLabels>` | — | Its own words in your language: `add`, `filters`, `clear`, `remove`, `and`, `or`, `all`, `any`, `yes`, `no`, `value`, `from`, `to`, `search`, `none`, `results`, and `operators`, one for each. |
| `locale` | `string` | — | The language numbers and dates are written in. By default the page's. |
| `className` | `string` | — | On the whole: its width, that of its place by default. |
| `field id` | `string` | — | What a condition calls it, and the name of the row's own field it looks at. |
| `field label` | `string` | — | Its name, in the menu and in the chip. |
| `field type` | `'text' \| 'number' \| 'options' \| 'date' \| 'boolean'` | `'text'` | What the pane holds, and the ways to compare. |
| `field icon` | `ReactNode` | — | Before the name. |
| `field accessor` | `(row) => unknown` | — | What `applyFilters` compares, where it is not the row's field of that name. With `options` it may be a list, which passes when one of its values does. |
| `field operators` | `GlassFilterOperator[]` | — | The ways to compare: `contains`, `not-contains`, `starts-with`, `is`, `is-not`, `over`, `under`, `before`, `after`, `between`, `empty`, `not-empty`. By default all that fit the type. |
| `field options` | `GlassListboxOption[]` | — | With `options`: what can be chosen, one or several. |
| `field format / step` | `Intl.NumberFormatOptions / number` | `— / 1` | With `number`: how it is written, and what an arrow key adds. What is typed is rounded to the step: give `0.01` for prices. |
| `field min / max` | `string` | — | With `date`: the first and the last day that can be chosen. |
| `applyFilters` | `(rows, value, fields, match?) => rows` | — | The rows that pass, in their order. Capitals and accents make no difference; with no condition you get the same array back. |

## Accessibility

- The row is a toolbar: one stop with Tab, and the arrow keys, Home and End go along the button, the parts of the chips and the words between them.
- Delete and Backspace on a part take its condition away, and the focus goes to what stands in its place.
- The pane is a dialog named after its field. It opens on what is there, marked, and gives the focus back to the part it came from; a new one that is given up gives it to + Filter.
- A screen reader hears how many rows are left, and after “and” or “or” what the word means for all conditions.
- With reduced motion nothing travels: panes are there and gone at once. Without WebGL2 they are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/filters
