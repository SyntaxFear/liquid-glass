import { useEffect, useState } from 'react'

import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassScatterPlot, type GlassScatterPlotProps } from '@/components/liquid-glass/glass-scatter-plot'

type Row = { name?: string; a: number | null; b: number | null; much?: number; kind?: string }
type Props = GlassScatterPlotProps<Row>
type W = Window & { use?: (o: Partial<Props>) => void; told?: unknown[]; keep?: (i: number | null) => void }
const w = () => window as W

const rows: Row[] = [
  { name: 'Right', a: 100, b: 20, kind: 'cold' },
  { name: 'Left', a: 0, b: 0, kind: 'warm' },
  { name: 'Middle', a: 50, b: 100, kind: 'cold' },
  { name: 'Near', a: 60, b: 60, kind: 'warm' },
]
const cloud = (count: number, by = 1): Row[] => Array.from({ length: count }, (_, i) => ({ name: `Nr ${i + 1}`, a: by * ((i * 0.618) % 1), b: by * ((i * 0.414) % 1), kind: 'abc'[i % 3], much: 1 + (i % 50) }))

export const Basic = () => <GlassScatterPlot aria-label="Plot" data={rows} x="a" y="b" label="name" group="kind" />
export const Many = () => <GlassScatterPlot aria-label="Plot" data={cloud(3000)} x="a" y="b" label="name" group="kind" />
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassScatterPlot aria-label="None" data={[] as Row[]} x="a" y="b" xLabel="Along" yLabel="Up" height={160} />
    <GlassScatterPlot aria-label="Only halves" data={[{ a: 1, b: null }, { a: null, b: 2 }]} x="a" y="b" height={160} />
  </div>
)
export const Long = () => (
  <GlassScatterPlot
    aria-label="Long"
    data={cloud(40, 12345678).map((row) => ({ ...row, name: `${row.name} Donaudampfschifffahrtsgesellschaftskapitän`, kind: `${row.kind} Eröffnungskurs am frühen Morgen des Tages danach` }))}
    x="a"
    y="b"
    label="name"
    group="kind"
    size="much"
    xLabel="Eröffnungskurs am Morgen"
    yLabel="Schlusskurs am Abend"
    format={{ style: 'currency', currency: 'EUR' }}
    xFormat={{ style: 'currency', currency: 'EUR' }}
  />
)

export const Popped = () => (
  <GlassPopover defaultOpen>
    <GlassPopoverTrigger>Points</GlassPopoverTrigger>
    <GlassPopoverContent className="w-90">
      <Basic />
    </GlassPopoverContent>
  </GlassPopover>
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<Props>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return (
    <GlassScatterPlot id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-md" aria-label="Plot" data={rows} x="a" y="b" label="name" onActiveChange={(i) => w().told?.push(i)} {...o}>
      {({ x, y }) => <path data-own="" d={`M${x(0)} ${y(0)}L${x(100)} ${y(100)}`} stroke="currentColor" />}
    </GlassScatterPlot>
  )
}
/** The parent keeps the point: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<number | null>(1)
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-4">
      <GlassScatterPlot aria-label="Refuses" data={rows} x="a" y="b" label="name" active={at} />
      <GlassScatterPlot aria-label="Late" data={rows} x="a" y="b" label="name" active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
