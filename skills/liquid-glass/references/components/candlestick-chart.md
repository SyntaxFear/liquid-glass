<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCandlestickChart

> A price over time: where each day opened and closed, and how far it went. A pane of clear glass stands over a day, and beside it roll its four prices.

```tsx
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
```

**Use it for**

- A price that moves within a day, a week or a month: a share, a currency, a room.
- Where how far it went matters as much as where it ended.
- Up to one candle for every 4 px of width: three months by day in a wide place.

**Not for**

- One price a day: use Chart with a line.
- Many years by day: put the days of a week or a month together first.
- For people who do not know candles: use Chart with an area.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/candlestick-chart.json
```

## Usage

```tsx
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'

const days = [
  { day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 },
  { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 },
  { day: '2026-10-05', open: 206, high: 213, low: 205, close: 211 },
]

<GlassCandlestickChart
  aria-label="Coffee, price by day"
  data={days}
  x="day"
  format={{ style: 'currency', currency: 'USD' }}
/>
```

The body goes from the opening to the closing price, and the thin line through it from the lowest to the highest. Hollow closed higher than it opened, filled lower. Rows stand one after the other, so days with no trade leave no hole; a row with no opening or closing price leaves one. The scale begins where the prices do. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Weeks or months, and a line of your own

```tsx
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
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

New rows go to their places on a spring, from the shape the old ones had. What you return from `children` is drawn over the candles in SVG: it is given `x(index)`, `y(price)` and the edges of the drawing.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Row[]` | — | The rows, from the earliest to the latest, each with its `open`, `high`, `low` and `close`. |
| `x` | `keyof Row \| (row) => string \| number \| Date` | — | What a row is of: a day as `2026-10-16`, with a time or without, a moment as an API writes it (`2026-10-16T09:00:00Z`), a Date, or a name. |
| `upTone` | `GlassChartTone` | `'green'` | The colour of a row that closed higher than it opened, or the same. |
| `downTone` | `GlassChartTone` | `'red'` | The colour of a row that closed lower. |
| `openLabel, highLabel, lowLabel, closeLabel` | `string` | `'Open', 'High', 'Low', 'Close'` | What the prices are called, on the pane and in the table. |
| `changeLabel` | `string` | `'Change'` | What the way from the opening to the closing price is called, in per cent. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How prices are written. With options, the scale shortens its own. |
| `xFormat` | `(x) => string` | — | How a row's name is written. Dates are written by the language on their own. |
| `locale` | `string` | `<html lang>` | The language of numbers and dates. |
| `min, max` | `number` | — | The scale takes in at least these prices. They never cut the data. |
| `height` | `number` | `240` | How tall it is with its axis, in px. The width is that of its place. |
| `children` | `(plot) => ReactNode` | — | SVG of your own over the candles, as in Chart: a mean, a line at a price. |
| `xLabel` | `string` | — | What the rows are of (`Day`), for the table a screen reader has. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when no row has a price. |
| `active` | `number \| null` | — | The row that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings its prices as a table for screen readers. Give it an `aria-label`: it names the table and the chart.
- It is one stop for Tab and is read as a slider: the arrow keys go from row to row and say its prices, Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.
- On a touch screen a tap reads and stays, and a finger that goes sideways reads along; one that goes up or down scrolls the page.
- Up and down differ in hollow and filled, and not only in colour. Bodies thinner than 5 px are all filled: there only the pane and the table say it.
- With reduced motion the candles fade in and the lens is at each one at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/candlestick-chart
