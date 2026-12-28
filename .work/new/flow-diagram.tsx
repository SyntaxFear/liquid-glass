import { useEffect, useState } from 'react'

import { GlassFlowDiagram, type GlassFlowDiagramProps } from '@/components/liquid-glass/glass-flow-diagram'

type W = Window & { use?: (o: Partial<GlassFlowDiagramProps>) => void; told?: unknown[]; keep?: (i: string | null) => void }
const w = () => window as W

const data = [
  { from: 'Order', to: 'In stock?' },
  { from: 'In stock?', to: 'Pack', label: 'Yes' },
  { from: 'In stock?', to: 'Reorder', label: 'No' },
  { from: 'Reorder', to: 'In stock?' },
  { from: 'Pack', to: 'Send' },
]

export const Basic = () => <GlassFlowDiagram aria-label="An order" data={data} />
export const Many = () => (
  <GlassFlowDiagram aria-label="Many" data={Array.from({ length: 90 }, (_, i) => ({ from: `n${i}`, to: `n${(i * 7 + 3) % 60}`, label: i % 4 ? undefined : `w${i}` }))} />
)
export const Empty = () => <GlassFlowDiagram aria-label="None" data={[]} />
export const Long = () => (
  <GlassFlowDiagram
    aria-label="Long names"
    nodes={[{ id: 'a', label: 'Donaudampfschifffahrtsgesellschaft', description: 'Everything that can be said of it, and a little more than that, on more than one line.' }]}
    data={[
      { from: 'a', to: 'Everyone who opened the letter and read it to its very end', label: 'After a very long while' },
      { from: 'a', to: 'سهولة الوصول إلى المنزل', label: 'نعم' },
      { from: 'a', to: '🏡', label: 'Rindfleischetikettierung' },
    ]}
  />
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassFlowDiagramProps>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return <GlassFlowDiagram id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-lg" aria-label="An order" data={data} onActiveChange={(i) => w().told?.push(i)} {...o} />
}
/** The parent keeps what is read: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<string | null>('Pack')
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex gap-6">
      <GlassFlowDiagram className="flex-1" aria-label="Refuses" data={data} active={at} />
      <GlassFlowDiagram className="flex-1" aria-label="Late" data={data} active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
/** With the lens on a step, for a picture. */
export const Read = () => (
  <div className="flex flex-col gap-8">
    <GlassFlowDiagram data={data} aria-label="A" active="In stock?" nodes={[{ id: 'In stock?', description: 'The shelf knows.' }]} />
    <GlassFlowDiagram data={data} aria-label="B" active="Pack" orientation="horizontal" />
  </div>
)
