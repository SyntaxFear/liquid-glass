import { useEffect, useState } from 'react'

import { GlassCandlestickChart, type GlassCandle, type GlassCandlestickChartProps } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

type Row = GlassCandle & { day: string }
type Props = GlassCandlestickChartProps<Row>
type W = Window & { use?: (o: Partial<Props>) => void; told?: unknown[]; keep?: (i: number | null) => void }
const w = () => window as W

const days: Row[] = [
  { day: '2026-10-01', open: 100, high: 120, low: 90, close: 110 },
  { day: '2026-10-02', open: 110, high: 115, low: 95, close: 100 },
  { day: '2026-10-05', open: 100, high: 104, low: 96, close: 100 },
  { day: '2026-10-06', open: 100, high: 140, low: 100, close: 140 },
]
const walk = (count: number, by = 1): Row[] =>
  Array.from({ length: count }, (_, i) => {
    const at = (k: number) => by * (100 + 20 * Math.sin(k / 90) + 3 * Math.sin(k * 1.7))
    return { day: new Date(Date.UTC(2018, 0, 1 + i)).toISOString().slice(0, 10), open: at(i), close: at(i + 1), high: Math.max(at(i), at(i + 1)) + 2 * by, low: Math.min(at(i), at(i + 1)) - 2 * by }
  })

export const Basic = () => <GlassCandlestickChart aria-label="Price" data={days} x="day" />
export const Many = () => <GlassCandlestickChart aria-label="Price" data={walk(3000)} x="day" />
export const Empty = () => (
  <div className="flex w-full flex-col gap-4">
    <GlassCandlestickChart aria-label="None" data={[] as Row[]} x="day" height={160} />
    <GlassCandlestickChart aria-label="Only gaps" data={[{ day: '2026-10-01', open: null, high: 3, low: 1, close: null }]} x="day" height={160} />
  </div>
)
export const Long = () => <GlassCandlestickChart aria-label="Long" data={walk(40, 123456)} x="day" openLabel="Eröffnungskurs am Morgen" format={{ style: 'currency', currency: 'EUR' }} />

export const Popped = () => (
  <GlassPopover defaultOpen>
    <GlassPopoverTrigger>Price</GlassPopoverTrigger>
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
    <GlassCandlestickChart id="mine" data-mine="" style={{ marginTop: 7 }} className="max-w-md" aria-label="Price" data={days} x="day" xLabel="Day" onActiveChange={(i) => w().told?.push(i)} {...o}>
      {({ left, right, y }) => <path data-own="" d={`M${left} ${y(100)}H${right}`} stroke="currentColor" />}
    </GlassCandlestickChart>
  )
}
/** The parent keeps the row: one refuses, one answers late. */
export const Kept = () => {
  const [at, set] = useState<number | null>(1)
  useEffect(() => void (w().keep = set), [])
  return (
    <div className="flex flex-col gap-4">
      <GlassCandlestickChart aria-label="Refuses" data={days} x="day" active={at} />
      <GlassCandlestickChart aria-label="Late" data={days} x="day" active={at} onActiveChange={(i) => i !== null && setTimeout(() => set(i), 80)} />
    </div>
  )
}
