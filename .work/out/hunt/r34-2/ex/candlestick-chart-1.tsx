'use client'

import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'

/** Thirty days of trade, Monday to Friday. */
const days = Array.from({ length: 42 }, (_, i) => new Date(Date.UTC(2026, 8, 7 + i)))
  .filter((day) => day.getUTCDay() % 6 !== 0)
  .map((day, i) => {
    const at = (k: number) => 3.1 + 0.32 * Math.sin(k / 5) + 0.012 * k + 0.07 * Math.sin(k * 2.3)
    const [open, close] = [at(i), at(i + 1)]
    const cents = (v: number) => Math.round(v * 100) / 100
    return { day: day.toISOString().slice(0, 10), open: cents(open), high: cents(Math.max(open, close) + 0.03 + 0.05 * Math.abs(Math.sin(i * 1.3))), low: cents(Math.min(open, close) - 0.03 - 0.05 * Math.abs(Math.cos(i * 1.9))), close: cents(close) }
  })

// Hollow and green closed higher than it opened, filled and red lower: nobody needs the colours. Point at a
// day, touch it, or reach it with Tab and the arrow keys: a pane of clear glass stands over its candle, and
// beside it roll its four prices. The weekends leave no hole.
export default function Demo() {
  return (
    <figure className="w-full max-w-2xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Coffee, a pound</figcaption>
      <GlassCandlestickChart aria-label="Coffee, price of a pound by day" data={days} x="day" xLabel="Day" format={{ style: 'currency', currency: 'USD' }} />
    </figure>
  )
}
