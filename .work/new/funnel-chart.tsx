import { useEffect, useState } from 'react'

import { GlassFunnelChart, type GlassFunnelChartProps } from '@/components/liquid-glass/glass-funnel-chart'

type W = Window & { use?: (o: Partial<GlassFunnelChartProps>) => void; told?: unknown[]; keep?: (i: number | null) => void }
const w = () => window as W

const steps = [
  { label: 'Seen', value: 1000 },
  { label: 'Tried', value: 500 },
  { label: 'Bought', value: 100 },
]

export const Basic = () => <GlassFunnelChart aria-label="Sales" data={steps} />
export const Many = () => <GlassFunnelChart aria-label="Levels" height={400} data={Array.from({ length: 300 }, (_, i) => ({ label: `Level ${i + 1}`, value: Math.round(9000 * Math.exp(-i / 90)) }))} />
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassFunnelChart aria-label="None" data={[]} />
    <GlassFunnelChart aria-label="Only gaps" data={[{ label: 'a', value: null }, { label: 'b', value: undefined }]} />
  </div>
)
export const Long = () => (
  <GlassFunnelChart
    aria-label="Long names"
    format={{ style: 'currency', currency: 'EUR' }}
    data={['Donaudampfschifffahrtsgesellschaft', 'Everyone who opened the letter and read it to its end', 'سهولة الوصول إلى المنزل من المحطة', '🏡'].map((label, i) => ({ label, value: 12345678.9 / (i + 1) }))}
  />
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassFunnelChartProps>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return <GlassFunnelChart id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-md" aria-label="Sales" data={steps} xLabel="Step" onActiveChange={(i) => w().told?.push(i)} {...o} />
}
/** The parent keeps the step: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<number | null>(1)
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-6">
      <GlassFunnelChart aria-label="Refuses" data={steps} active={at} />
      <GlassFunnelChart aria-label="Late" data={steps} active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
