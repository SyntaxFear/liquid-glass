import { useEffect, useState } from 'react'

import { GlassRadarChart, type GlassRadarChartProps } from '@/components/liquid-glass/glass-radar-chart'

type Row = Record<string, string | number | null | undefined>
type W = Window & { use?: (o: Partial<GlassRadarChartProps<Row>>) => void; told?: unknown[]; keep?: (i: number | null) => void }
const w = () => window as W

const marks: Row[] = [
  { of: 'Quiet', a: 8, b: 3 },
  { of: 'Kitchen', a: 4, b: 9 },
  { of: 'Beds', a: 9, b: 2 },
  { of: 'Garden', a: 6, b: 6 },
]
const two = [{ key: 'a', label: 'Lake' }, { key: 'b', label: 'Hill' }]

export const Basic = () => <GlassRadarChart aria-label="Marks" data={marks} x="of" series={two} max={10} />
export const Many = () => <GlassRadarChart aria-label="Load" data={Array.from({ length: 1000 }, (_, i) => ({ of: `Server ${i + 1}`, a: 40 + 30 * Math.sin(i / 40) }))} x="of" series={[{ key: 'a' }]} />
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassRadarChart aria-label="None" data={[] as Row[]} x="of" series={two} height={160} />
    <GlassRadarChart aria-label="Only gaps" data={[{ of: 'a', a: null }, { of: 'b', a: null }]} x="of" series={[{ key: 'a' }]} height={160} />
  </div>
)
const long = ['Donaudampfschifffahrtsgesellschaft', 'How well everything in the kitchen is kept', 'سهولة الوصول إلى المنزل من المحطة', '🏡', 'Wi-Fi', 'What there is to do in the evening when it rains']
export const Long = () => <GlassRadarChart aria-label="Long names" data={long.map((of, i) => ({ of, a: 1234567.89 * (i + 1), b: 3e6 }))} x="of" series={[{ key: 'a', label: 'The house at the end of the lake with the red door' }, { key: 'b', label: 'Hill' }]} format={{ style: 'currency', currency: 'EUR' }} />

/** Everything can be changed from the test. */
export const Driven = () => {
  const [o, set] = useState<Partial<GlassRadarChartProps<Row>>>({})
  useEffect(() => {
    w().told ??= []
    w().use = (next) => set(next)
  }, [])
  return <GlassRadarChart id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-md" aria-label="Marks" data={marks} x="of" xLabel="Mark for" series={two} max={10} onActiveChange={(i) => w().told?.push(i)} {...o} />
}
/** The parent keeps the row: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<number | null>(1)
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-4">
      <GlassRadarChart aria-label="Refuses" data={marks} x="of" series={two} active={at} />
      <GlassRadarChart aria-label="Late" data={marks} x="of" series={two} active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
