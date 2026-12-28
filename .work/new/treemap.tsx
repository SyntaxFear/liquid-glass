import { useEffect, useState } from 'react'

import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTreemap, type GlassTreemapNode, type GlassTreemapProps } from '@/components/liquid-glass/glass-treemap'

type Props = GlassTreemapProps
type W = Window & { use?: (o: Partial<Props>) => void; told?: unknown[]; keep?: (i: number | null) => void }
const w = () => window as W

const parts: GlassTreemapNode[] = [
  { label: 'Small', children: [{ label: 'Pea', value: 5 }, { label: 'Nut', value: 15 }] },
  { label: 'Large', children: [{ label: 'Oak', value: 60 }, { label: 'Elm', children: [{ label: 'Leaf', value: 12 }, { label: 'Twig', value: 8 }] }] },
]
const many = (count: number): GlassTreemapNode[] => Array.from({ length: 8 }, (_, g) => ({ label: `Group ${g + 1}`, children: Array.from({ length: count / 8 }, (_, i) => ({ label: `Nr ${i + 1}`, value: 1 + ((i * 37 + g * 11) % 97) })) }))

export const Basic = () => <GlassTreemap aria-label="Parts" data={parts} />
export const Many = () => <GlassTreemap aria-label="Parts" data={many(3000)} />
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassTreemap aria-label="None" data={[]} height={160} />
    <GlassTreemap aria-label="Only nothing" data={[{ label: 'A', value: 0 }, { label: 'B', value: -3 }, { label: 'C', children: [] }]} height={160} />
  </div>
)
export const Long = () => (
  <GlassTreemap
    aria-label="Long"
    data={['Eröffnungskurs am frühen Morgen des Tages danach', 'Donaudampfschifffahrtsgesellschaftskapitän', 'Rest'].map((label, g) => ({
      label,
      children: Array.from({ length: 6 }, (_, i) => ({ label: `${i + 1} ${i % 2 ? 'Donaudampfschifffahrtsgesellschaft' : 'A very long name of many short words that goes on'}`, value: 12345678.9 / (i + 1) / (g + 1) })),
    }))}
    ofAllLabel="Anteil an allem zusammen"
    ofGroupLabel="Anteil an seiner Gruppe"
    format={{ style: 'currency', currency: 'EUR' }}
  />
)

export const Popped = () => (
  <GlassPopover defaultOpen>
    <GlassPopoverTrigger>Parts</GlassPopoverTrigger>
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
  return <GlassTreemap id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-md" aria-label="Parts" data={parts} onActiveChange={(i) => w().told?.push(i)} {...o} />
}
/** The parent keeps the tile: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<number | null>(1)
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-4">
      <GlassTreemap aria-label="Refuses" data={parts} active={at} />
      <GlassTreemap aria-label="Late" data={parts} active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
