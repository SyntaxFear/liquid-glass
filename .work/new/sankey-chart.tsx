import { useEffect, useState } from 'react'

import { GlassSankeyChart, type GlassSankeyChartProps } from '@/components/liquid-glass/glass-sankey-chart'

type W = Window & { use?: (o: Partial<GlassSankeyChartProps>) => void; told?: unknown[]; keep?: (i: string | number | null) => void }
const w = () => window as W

const data = [
  { from: 'a', to: 'mid', value: 60 },
  { from: 'b', to: 'mid', value: 40 },
  { from: 'mid', to: 'x', value: 70 },
  { from: 'mid', to: 'y', value: 20 },
]

export const Basic = () => <GlassSankeyChart aria-label="Money" data={data} />
export const Many = () => (
  <GlassSankeyChart
    aria-label="Many"
    height={420}
    data={Array.from({ length: 300 }, (_, i) => ({ from: `s${Math.floor(i / 75)}-${i % 25}`, to: `s${Math.floor(i / 75) + 1}-${(i * 7) % 25}`, value: 1 + ((i * 37) % 90) }))}
  />
)
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassSankeyChart aria-label="None" data={[]} />
    <GlassSankeyChart aria-label="Only gaps" data={[{ from: 'a', to: 'b', value: null }, { from: 'a', to: 'c', value: 0 }]} />
  </div>
)
export const Long = () => (
  <GlassSankeyChart
    aria-label="Long names"
    format={{ style: 'currency', currency: 'EUR' }}
    data={[
      { from: 'Donaudampfschifffahrtsgesellschaft', to: 'Everyone who opened the letter and read it to its end', value: 12345678.9 },
      { from: 'سهولة الوصول إلى المنزل', to: 'Everyone who opened the letter and read it to its end', value: 7345678.9 },
      { from: 'Everyone who opened the letter and read it to its end', to: 'Those who came back a second time', value: 9345678.9 },
      { from: 'Everyone who opened the letter and read it to its end', to: '🏡', value: 5345678.9 },
    ]}
  />
)

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassSankeyChartProps>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return <GlassSankeyChart id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-lg" aria-label="Money" data={data} onActiveChange={(i) => w().told?.push(i)} {...o} />
}
/** The parent keeps what is read: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<string | number | null>('mid')
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-6">
      <GlassSankeyChart aria-label="Refuses" data={data} active={at} />
      <GlassSankeyChart aria-label="Late" data={data} active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
/** With the lens on a band and on a thing, for a picture. */
export const Read = () => (
  <div className="flex flex-col gap-8">
    <GlassSankeyChart data={data} aria-label="A" active="mid" height={220} />
    <GlassSankeyChart data={data} aria-label="B" active={2} height={220} />
  </div>
)
/** Four columns, for a phone. */
export const Narrow = () => (
  <GlassSankeyChart
    aria-label="Budget"
    format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
    data={[
      { from: 'Salary', to: 'Budget', value: 3200 },
      { from: 'Garden flat', to: 'Budget', value: 900 },
      { from: 'Budget', to: 'Home', value: 1750 },
      { from: 'Budget', to: 'Food', value: 780 },
      { from: 'Budget', to: 'Market', value: 420 },
      { from: 'Home', to: 'Rent and all that', value: 1300 },
      { from: 'Food', to: 'Restaurants', value: 450 },
      { from: 'Market', to: 'Fruit and flowers', value: 300 },
    ]}
  />
)
