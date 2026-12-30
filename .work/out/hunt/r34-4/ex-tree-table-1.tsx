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
