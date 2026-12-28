import { useEffect, useState } from 'react'

import { GlassHeatmap, GlassHeatmapDays, type GlassHeatmapCell } from '@/components/liquid-glass/glass-heatmap'

type W = Window & { use?: (o: object) => void; days?: (o: object) => void; told?: unknown[]; keep?: (c: GlassHeatmapCell | null) => void }
const w = () => window as W
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const hours = Array.from({ length: 12 }, (_, i) => `${i + 8}:00`)
const grid = (rows: number, columns: number) => Array.from({ length: rows }, (_, r) => Array.from({ length: columns }, (_, c) => (r * 7 + c * 13) % 48))

export const Basic = () => <GlassHeatmap aria-label="Visitors" rows={days} columns={hours} data={grid(5, 12)} />
export const Many = () => <GlassHeatmap aria-label="Load" rows={Array.from({ length: 60 }, (_, i) => `Server ${i + 1}`)} columns={Array.from({ length: 100 }, (_, i) => `${i}`)} data={grid(60, 100)} />
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassHeatmap aria-label="None" rows={[]} columns={[]} data={[]} />
    <GlassHeatmap aria-label="Only gaps" rows={['a', 'b']} columns={['x', 'y']} data={[[null, undefined], [NaN]]} empty="Not measured yet" />
    <GlassHeatmapDays aria-label="No days" data={[]} />
  </div>
)
export const Long = () => (
  <GlassHeatmap
    aria-label="Long names"
    rows={['Donaudampfschifffahrtsgesellschaftskapitän', 'مدينة تبليسي القديمة', 'A name that is made of a good many words']}
    columns={['Unbeschreiblichaußergewöhnlich', 'Two words', 'Last']}
    data={[[1e9, 2.5e9, 3], [4, null, 6], [7, 8, 9]]}
  />
)
/** Everything can be changed from the outside; what it tells is kept in `told`. */
export function Driven() {
  const [more, use] = useState<object>({})
  useEffect(() => void Object.assign(w(), { use, told: [] }), [])
  return <GlassHeatmap id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-md" aria-label="Visitors" rows={['a', 'b', 'c']} columns={['x', 'y', 'z', 'v']} data={[[0, 10, 20, 30], [40, null, 60, 70], [80, 90, 100, 5]]} onActiveChange={(cell) => w().told?.push(cell)} {...more} />
}
export function Days() {
  const [more, use] = useState<object>({})
  useEffect(() => void Object.assign(w(), { days: use, told: [] }), [])
  return (
    <GlassHeatmapDays
      aria-label="Runs"
      data={Array.from({ length: 366 }, (_, i) => ({ date: new Date(Date.UTC(2028, 0, 1 + i)).toISOString().slice(0, 10), value: i % 11 }))}
      onActiveChange={(day) => w().told?.push(day)}
      {...more}
    />
  )
}
/** The cell is the parent's: it stays, comes late, or is refused. */
export function Kept() {
  const [cell, set] = useState<GlassHeatmapCell | null>({ row: 1, column: 1 })
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-6">
      <GlassHeatmap aria-label="Refuses" rows={days} columns={hours} data={grid(5, 12)} active={cell} />
      <GlassHeatmap aria-label="Late" rows={days} columns={hours} data={grid(5, 12)} active={cell} onActiveChange={(next) => setTimeout(() => set(next), 80)} />
    </div>
  )
}
