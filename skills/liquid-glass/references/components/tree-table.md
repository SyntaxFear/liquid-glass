<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTreeTable

> A table whose rows hold rows: a budget and what it is made of, folders and their sizes. A press opens a row, and the figures keep their columns.

```tsx
'use client'

import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

type Post = { id: string; name: string; planned: number; spent: number; children?: Post[] }
/** A post that is the sum of what is in it. */
const sum = (id: string, name: string, children: Post[]): Post => ({ id, name, children, planned: children.reduce((all, { planned }) => all + planned, 0), spent: children.reduce((all, { spent }) => all + spent, 0) })

const budget = [
  sum('travel', 'Travel', [
    sum('flights', 'Flights', [
      { id: 'out', name: 'Tbilisi to Lisbon', planned: 1240, spent: 1190 },
      { id: 'back', name: 'Lisbon to Tbilisi', planned: 1160, spent: 1190 },
    ]),
    { id: 'trains', name: 'Trains', planned: 320, spent: 284 },
    { id: 'taxis', name: 'Taxis', planned: 150, spent: 96 },
  ]),
  sum('stay', 'Stay', [
    { id: 'lisbon', name: 'Four nights in Lisbon', planned: 880, spent: 880 },
    { id: 'porto', name: 'Two nights in Porto', planned: 390, spent: 415 },
  ]),
  sum('food', 'Food', [
    { id: 'market', name: 'Market', planned: 240, spent: 131 },
    { id: 'out-food', name: 'Eating out', planned: 520, spent: 368 },
  ]),
  { id: 'gifts', name: 'Gifts', planned: 200, spent: 45 },
]
const money = (value: number) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'Trip' },
  { accessor: 'planned', header: 'Planned', align: 'end', width: 92, cell: ({ planned }) => money(planned) },
  { accessor: 'spent', header: 'Spent', align: 'end', width: 92, cell: ({ spent }) => money(spent) },
]

// Press Stay: what it is made of comes out under it, and the figures keep their columns. With the keys,
// right opens a row and goes in, left goes out and shuts it.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassTreeTable aria-label="Budget" columns={columns} data={budget} defaultExpanded={['travel']} className="max-w-md" />
    </div>
  )
}
```

**Use it for**

- Totals and what they are made of: a budget, hours, stock.
- Folders or parts with a size, a date, a state beside each.

**Not for**

- Names alone: use Tree View, where they can be moved and renamed too.
- Rows that are all alike, to sort and to filter: use Data Table.
- A few rows that open on a text: use Accordion.
- More than a few hundred rows open at once: let them come with `loadChildren`, or use the pages of Data Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tree-table.json
```

The ticks and the empty state stand on UI SDK, so Tree Table needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

const columns: GlassTreeTableColumn<Post>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'spent', header: 'Spent', align: 'end', cell: (post) => money(post.spent) },
]

<GlassTreeTable
  aria-label="Budget"
  columns={columns}
  data={[{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }] }]}
  defaultExpanded={['travel']}
/>
```

What is in a row is its `children`; yours are called something else: say so with `childRows`. A row is known by its `id`, or by what `rowId` gives. The first column holds the names and has the room that the others leave; give the others a `width`, and they stay as wide when longer figures come out.

## Examples

### Files that are fetched, and boxes to tick

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { File02Icon, Folder01Icon, FolderOpenIcon } from '@hugeicons/core-free-icons'

import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

type File = { id: string; name: string; size: number; changed: string; children?: File[] }

const files: File[] = [
  { id: 'photos', name: 'Photos', size: 4210, changed: 'Dec 12', children: [] },
  { id: 'letters', name: 'Letters', size: 18, changed: 'Dec 9', children: [] },
  { id: 'map', name: 'Map of the lakes.pdf', size: 24, changed: 'Nov 30' },
]
const inside: Record<string, File[]> = {
  photos: [
    { id: 'summer', name: 'Summer', size: 2980, changed: 'Aug 31', children: [] },
    { id: 'kazbek', name: 'Kazbek at six.jpg', size: 12, changed: 'Oct 2' },
    { id: 'jeep', name: 'The jeep.jpg', size: 9, changed: 'Oct 2' },
  ],
  summer: [
    { id: 'boat', name: 'Boat.mov', size: 2210, changed: 'Aug 14' },
    { id: 'harbour', name: 'Harbour.mov', size: 770, changed: 'Aug 15' },
  ],
}
const megabytes = (size: number) => (size < 1000 ? `${size} MB` : `${(size / 1000).toFixed(1)} GB`)
const columns: GlassTreeTableColumn<File>[] = [
  { accessor: 'name', header: 'Name' },
  { accessor: 'changed', header: 'Changed', width: 84 },
  { accessor: 'size', header: 'Size', align: 'end', width: 84, cell: ({ size }) => megabytes(size) },
]

// Open Photos: what is in it is fetched, and a small spinner turns in the chevron's place meanwhile.
// Tick a folder, and all that is in it is ticked; untick one of them, and the folder's box is half on.
// (Letters cannot be fetched at first: it shuts and says so, and the next press tries again.)
export default function Demo() {
  const [tries] = useState({ letters: 0 })
  return (
    <GlassTreeTable
      aria-label="Files"
      columns={columns}
      data={files}
      icon={(file, open) => <HugeiconsIcon icon={!file.children ? File02Icon : open ? FolderOpenIcon : Folder01Icon} />}
      selectable
      defaultSelected={['map']}
      loadChildren={({ id }) =>
        new Promise((done, fail) => {
          setTimeout(() => (id === 'letters' && !tries.letters++ ? fail(new Error('offline')) : done(inside[id])), 900)
        })
      }
      stickyHeader
      className="max-h-96 max-w-lg"
    />
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

With `loadChildren` an empty list is asked for the first time it opens. With `selectable` a row that holds others stands for all of them: `selected` lists the ticked rows that hold no others.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `GlassTreeTableColumn<Row>[]` | — | `accessor` and `header`, and if you like `cell`, `align`, `width` (at least, in px) and `id`. The first holds the names. Keep the array the same between renders. |
| `data` | `Row[]` | — | The rows, each with what is in it. |
| `childRows` | `(row) => Row[] \| undefined` | — | What is in a row. A list makes it one that opens. By default its `children`. |
| `rowId` | `(row) => string` | — | What tells a row from all the others. By default its `id`, else its place. |
| `icon` | `(row, open) => ReactNode` | — | An icon before the name. |
| `expanded / defaultExpanded` | `string[]` | — | The rows that are open. |
| `onExpandedChange` | `(expanded: string[]) => void` | — | Runs with the rows that are open. |
| `loadChildren` | `(row, { signal }) => Promise<Row[] \| void>` | — | Fetches what is in an empty row, the first time it opens. If it fails the row shuts, and the next press tries again. |
| `selectable` | `boolean` | `false` | A box to tick before each row, and one in the header for all. |
| `selected / defaultSelected` | `string[]` | — | The ticked rows that hold no others. |
| `onSelectedChange` | `(selected: string[]) => void` | — | Runs with them. |
| `density` | `'compact' \| 'default' \| 'relaxed'` | `'default'` | Rows of 36, 44 or 52 px. |
| `stickyHeader / stickyColumn` | `boolean` | `false` | The header, or the names, stay while the rest goes by under them. For the header give it a height. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | `bare` has nothing under it, for a card or a panel of your own. |
| `empty` | `ReactNode` | `'Nothing here'` | In an open row with nothing in it, and in a table with no rows. |
| `selectLabel / selectAllLabel` | `string` | `'Select' / 'Select all'` | The accessible names of the boxes. |
| `loadingLabel / errorLabel` | `string` | `'Loading' / 'Not loaded'` | What is read out while a row's own are fetched, and what stands beside one where that failed. |
| `className` | `string` | — | On the whole: its width (that of its place by default) and its height, in which the rows scroll. |
| `…` | `table props` | — | Every other native prop goes to the table: `aria-label`, `id`, `data-*`… |

## Accessibility

- It is a tree of rows (`treegrid`): each says its level, its place among its own, and whether it is open.
- It is one stop of the Tab key. Up and down go from row to row, right opens and goes in, left goes out and shuts, Home and End go to the ends, letters to a name. Right to left the two change places.
- Enter opens and shuts, and so does Space; with `selectable`, Space ticks.
- Shut a row with the focus in it, or take that row away, and the one around it has the focus.
- With reduced motion rows are at their places at once. Without WebGL2 the pane is a frosted one.

Source: https://liquidglasskit.vercel.app/docs/tree-table
