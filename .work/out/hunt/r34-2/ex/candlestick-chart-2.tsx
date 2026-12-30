'use client'

import { useState } from 'react'

import { GlassCandlestickChart, type GlassCandle } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Trade = GlassCandle & { day: string }

/** Two years, a candle a week; and the last quarter of it, a candle a day. */
const walk = (count: number, step: number, wild: number): Trade[] =>
  Array.from({ length: count }, (_, i) => {
    const at = (k: number) => 84 + 26 * Math.sin(k / (count / 5)) + (k / count) * 30 + wild * Math.sin(k * 1.9) + wild * Math.sin(k * 0.7)
    const [open, close] = [at(i), at(i + 1)]
    const reach = wild * (0.4 + Math.abs(Math.sin(i * 1.3)))
    return { day: new Date(Date.UTC(2026, 9, 1 - (count - i) * step)).toISOString().slice(0, 10), open: Math.round(open), high: Math.round(Math.max(open, close) + reach), low: Math.round(Math.min(open, close) - reach), close: Math.round(close) }
  })
const RANGES = { weeks: walk(104, 7, 4), months: walk(24, 30.44, 7) }

/** The mean closing price of a row and the ones before it, eight in all. */
const mean = (rows: Trade[], i: number) => {
  const some = rows.slice(Math.max(0, i - 7), i + 1)
  return some.reduce((sum, { close }) => sum + (close ?? 0), 0) / some.length
}

// Change it: the candles go from the shape they had to the new one. The line of the mean is drawn by the demo,
// with `children`, which is told where a row and a price are.
export default function Demo() {
  const [range, setRange] = useState<keyof typeof RANGES>('months')
  const rows = RANGES[range]
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">A night by the sea</h3>
        <GlassTabs
          aria-label="Candles"
          size="sm"
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'weeks', label: 'By week' },
            { value: 'months', label: 'By month' },
          ]}
        />
      </div>
      <GlassCandlestickChart aria-label="Price of a night by the sea" data={rows} x="day" xLabel="From" openLabel="First" closeLabel="Last" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} height={280}>
        {({ x, y }) => <path d={`M${rows.map((_, i) => `${x(i)} ${y(mean(rows, i))}`).join('L')}`} fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} strokeLinejoin="round" strokeDasharray="4 4" />}
      </GlassCandlestickChart>
    </div>
  )
}
