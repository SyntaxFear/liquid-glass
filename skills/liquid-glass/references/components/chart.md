<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassChart

> Numbers as a picture: lines, areas, bars, a ring, and a line the size of a word. Point at one, and a clear lens rides along it to the nearest point and shows what it says.

```tsx
import { GlassLineChart } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', nights: 212 },
  { month: '2026-02-01', nights: 268 },
  { month: '2026-03-01', nights: 241 },
  { month: '2026-04-01', nights: 356 },
  { month: '2026-05-01', nights: 402 },
  { month: '2026-06-01', nights: 538 },
  { month: '2026-07-01', nights: 694 },
  { month: '2026-08-01', nights: 721 },
  { month: '2026-09-01', nights: 563 },
  { month: '2026-10-01', nights: 418 },
  { month: '2026-11-01', nights: 297 },
  { month: '2026-12-01', nights: 455 },
]

// The line is drawn from January on, once. Then move the pointer over it, or press and slide a finger:
// a clear lens rides along the line to the nearest month, bending what is under its rim, and the pane
// beside it rolls to that month's number. With the keyboard, Tab reaches it and the arrow keys move it.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Nights booked in 2026</figcaption>
      <GlassLineChart aria-label="Nights booked in 2026" data={months} x="month" xLabel="Month" series={[{ key: 'nights', label: 'Nights' }]} />
    </figure>
  )
}
```

**Use it for**

- How something went over time (a line), how much of it there was (an area), or which is the largest (bars).
- How a whole splits into up to six parts, at a glance (a ring).
- The way to a number, beside that number: a sparkline in a table or a tile.

**Not for**

- One number: use Stat.
- Exact figures to look up or compare one by one: use Table.
- How far a task has come: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chart.json
```

## Usage

```tsx
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', lisbon: 212, porto: 148 },
  { month: '2026-02-01', lisbon: 268, porto: null },
  { month: '2026-03-01', lisbon: 241, porto: 190 },
]

<GlassLineChart
  aria-label="Nights booked"
  data={months}
  x="month"
  series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
/>

<GlassBarChart aria-label="Income" data={trips} x="trip" series={[{ key: 'total' }]} format={{ style: 'currency', currency: 'EUR' }} horizontal />

<GlassDonutChart aria-label="Where guests come from" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }]} />

<GlassSparkline data={[3, 5, 4, 8]} />
```

`x` says what a row is of. A name takes the next place; a number stands where it belongs; and a day, written as `2026-10-16` (with a time or without) or as a Date, stands as far from the next as it is in time, and is named by the page's language: days, months or years, as many as fit. A time with seconds or a zone, as a server sends it (`2026-10-16T08:00:00Z`), is taken for a name: hand it over as a Date, `x={(row) => new Date(row.at)}`. The scale stands on round numbers. Bars and areas begin at zero, and a line does too unless all of it is far from there. `null` leaves a gap, not a zero.

The marks are plain SVG: what is read is not glass. The lens is there only while someone reads. On a single line it is round and bends the line at its rim; over several lines or a group of bars it is a tall pane that leaves them as they are. It moves with the pointer, a finger or the arrow keys, always along the line, never across.

## Examples

### Several lines, and a range

```tsx
'use client'

import { useState } from 'react'

import { GlassLineChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Stay = { day: string; tbilisi: number; batumi: number | null; mestia: number }

const series: GlassChartSeries<Stay>[] = [
  { key: 'tbilisi', label: 'Tbilisi' },
  { key: 'batumi', label: 'Batumi' },
  { key: 'mestia', label: 'Mestia' },
]

/** How full three houses were, in per cent. Batumi was shut for a week in October: nothing, not zero. */
const year: Stay[] = Array.from({ length: 365 }, (_, i) => {
  const season = Math.sin(((i - 100) / 365) * 2 * Math.PI)
  const week = Math.sin((i / 7) * 2 * Math.PI)
  const full = (middle: number, swing: number, weekend: number) => Math.round(Math.min(100, middle + swing * season + weekend * week + 3 * Math.sin(i * 1.7)))
  return {
    day: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
    tbilisi: full(66, 12, 8),
    batumi: i >= 343 && i < 350 ? null : full(48, 38, 6),
    mestia: full(38, -20, 5),
  }
})

/** Every day of the last month or three, and a day a week of the whole year. */
const RANGES = { month: year.slice(-31), quarter: year.slice(-92), year: year.filter((_, i) => i % 7 === 0) }

// Change the range: the lines go from the shape they had to the new one, and the names under them from
// days to months. Each line has a dash of its own, so nobody needs the colours. Over three of them the
// lens is a tall one, and the pane has every value; in the gap Batumi has none. The line at 80 % is
// drawn by the demo, with `children`.
export default function Demo() {
  const [range, setRange] = useState<keyof typeof RANGES>('month')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Beds taken</h3>
        <GlassTabs
          aria-label="Range"
          size="sm"
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'month', label: 'Month' },
            { value: 'quarter', label: 'Quarter' },
            { value: 'year', label: 'Year' },
          ]}
        />
      </div>
      <GlassLineChart
        aria-label="Beds taken, by house"
        data={RANGES[range]}
        x="day"
        xLabel="Day"
        series={series}
        min={0}
        max={100}
        format={(value) => `${value}%`}
        height={260}
      >
        {({ left, right, y }) => (
          <>
            <line x1={left} x2={right} y1={y(80)} y2={y(80)} stroke="currentColor" strokeOpacity={0.55} />
            <text x={right} y={y(80) - 6} textAnchor="end" fill="currentColor" fillOpacity={0.7}>
              Target
            </text>
          </>
        )}
      </GlassLineChart>
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

New values go to their places on a spring, from the shape the line had, also when there are more or fewer of them. Every line has its own dash and its own colour, and the legend shows both. What you return from `children` is drawn over the marks in SVG: it is given `x(index)`, `y(value)` and the edges of the drawing.

### Bars: beside, stacked, lying

```tsx
'use client'

import { useState } from 'react'

import { GlassBarChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Trip = { trip: string; guide: number; stay: number; food: number }

const trips: Trip[] = [
  { trip: 'Kazbek on foot', guide: 5400, stay: 7200, food: 3100 },
  { trip: 'Svaneti towers', guide: 4300, stay: 9800, food: 3900 },
  { trip: 'Wine in Kakheti', guide: 2600, stay: 4100, food: 6700 },
  { trip: 'Batumi coast', guide: 1500, stay: 8600, food: 4400 },
  { trip: 'Tbilisi weekend', guide: 1900, stay: 5200, food: 3600 },
]

const series: GlassChartSeries<Trip>[] = [
  { key: 'stay', label: 'Stay' },
  { key: 'food', label: 'Food' },
  { key: 'guide', label: 'Guide' },
]

// Side by side to compare the parts, on top of each other to compare the wholes, and lying down where
// the names are long: the bars go from one to the other on a spring. On a bar chart the lens is a pane
// around the whole group. Tab to it and use the arrow keys, or tap a group on a phone.
export default function Demo() {
  const [way, setWay] = useState<'beside' | 'stacked' | 'lying'>('beside')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">What a trip brought in</h3>
        <GlassTabs
          aria-label="Bars"
          size="sm"
          value={way}
          onValueChange={setWay}
          options={[
            { value: 'beside', label: 'Beside' },
            { value: 'stacked', label: 'Stacked' },
            { value: 'lying', label: 'Lying' },
          ]}
        />
      </div>
      <GlassBarChart
        aria-label="What a trip brought in"
        data={trips}
        x="trip"
        xLabel="Trip"
        series={series}
        stacked={way !== 'beside'}
        totalLabel={way !== 'beside' ? 'Total' : undefined}
        horizontal={way === 'lying'}
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        height={260}
      />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

Beside each other to compare the parts, `stacked` to compare the wholes, `horizontal` for long names. `totalLabel` adds the sum of a row to its values.

### A ring and sparklines

```tsx
import { GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const channels = [
  { label: 'Direct', value: 412 },
  { label: 'Partners', value: 286 },
  { label: 'Search', value: 174 },
  { label: 'Friends', value: 98 },
  { label: 'Other', value: 41, tone: 'neutral' as const },
]

const guides = [
  { guide: 'Nino Beridze', trips: 31, weeks: [2, 3, 2, 4, 3, 5, 4, 8] },
  { guide: 'Kwame Mensah', trips: 26, weeks: [4, 5, 3, 3, 4, 2, 3, 2] },
  { guide: 'Lucía Ortega', trips: 19, weeks: [1, 1, null, null, 3, 4, 5, 5] },
]

// The ring opens once, clockwise. Point at a part, or at its line in the list: the lens goes along the
// ring to it and the middle rolls from the sum to that part. In the table every row has a sparkline,
// a drawing with no script; a week that is missing is a gap in it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <GlassDonutChart aria-label="Where guests come from" data={channels} totalLabel="Guests" />
      <GlassTable density="compact" aria-label="Trips by guide">
        <GlassTableHeader>
          <GlassTableRow>
            <GlassTableHead>Guide</GlassTableHead>
            <GlassTableHead>Last 8 weeks</GlassTableHead>
            <GlassTableHead numeric>Trips</GlassTableHead>
          </GlassTableRow>
        </GlassTableHeader>
        <GlassTableBody>
          {guides.map(({ guide, trips, weeks }) => (
            <GlassTableRow key={guide}>
              <GlassTableCell className="font-medium">{guide}</GlassTableCell>
              <GlassTableCell>
                <GlassSparkline data={weeks} min={0} max={8} className="block h-7 w-20" aria-label={`Trips a week, lately ${weeks.at(-1)}`} />
              </GlassTableCell>
              <GlassTableCell numeric>{trips}</GlassTableCell>
            </GlassTableRow>
          ))}
        </GlassTableBody>
      </GlassTable>
    </div>
  )
}
```

This example also uses Table:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table.json
```

The ring has its sum in the middle, and the part you point at takes its place. A sparkline is one small SVG with no script and no glass, so a long table may have one in every row. It stretches with its box; give several the same `min` and `max` to compare them.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Row[]` | — | The rows, in the order they stand along the axis. |
| `series` | `{ key, label?, tone?, color? }[]` | — | The numbers of a row to draw: the field, its name, and its colour (`tone` is one of `blue`, `orange`, `teal`, `purple`, `pink`, `gold`, or `green`, `red` and `neutral` where the colour means something; `color` is any CSS colour). By default the six in that order, then grey. Say the tone where series come and go, so that each keeps its own. |
| `x` | `keyof Row \| (row) => string \| number \| Date` | — | What a row is of: a field, or a function of the row. |
| `stacked` | `boolean` | `false` | Areas and bars: one series on top of the other. |
| `horizontal` | `boolean` | `false` | Bars lie down, with room for long names. |
| `curve` | `'smooth' \| 'straight'` | `'smooth'` | Lines and areas. A smooth one never goes past a point, so it shows no peak that is not in the data. |
| `format` | `Intl.NumberFormatOptions \| (value) => string` | — | How numbers are written. With options, the scale shortens its own (`€12K`). |
| `xFormat` | `(x) => string` | — | How a row's name is written. Dates are written by the language on their own. |
| `locale` | `string` | `<html lang>` | The language of numbers and dates. |
| `min, max` | `number` | — | The scale takes in at least these values (0 and 100 for shares). They never cut the data. |
| `height` | `number` | `240` | How tall the drawing is with its axis, in px; for the ring, how large it is (200). The width is that of its place. |
| `legend` | `boolean` | — | The names over the drawing. By default where there is more than one series, and beside a ring. |
| `totalLabel` | `string` | — | What the sum of a row is called; it then stands under the values and in the table. In the ring, the word in the middle (`Total`). |
| `xLabel` | `string` | — | What the rows are of (`Month`), for the table a screen reader has. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when there is nothing to draw. |
| `active` | `number \| null` | — | The row that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. Give two charts the same one and they are read together. |
| `GlassChart mark` | `'line' \| 'area' \| 'bar'` | — | What the frame itself draws: `GlassLineChart`, `GlassAreaChart` and `GlassBarChart` are it with one of these. Without it, only your `children`. |
| `children` | `(plot) => ReactNode` | — | SVG of your own over the marks, from `x(index)`, `y(value)`, `left`, `right`, `top` and `bottom`, in px. With `horizontal`, `x` runs down and `y` across. |
| `GlassDonutChart data` | `{ label, value, tone?, color? }[]` | — | The parts, the largest first. It also takes `totalLabel`, `height`, `legend`, `format`, `locale`, `empty` and `active`. |
| `GlassSparkline data` | `(number \| null)[]` | — | The values, one after the other. |
| `GlassSparkline tone, color` | `string` | `'blue'` | Its colour, as a series has it. |
| `GlassSparkline area, dot` | `boolean` | `false, true` | Filled down to its foot; a dot on the last value. |
| `GlassSparkline min, max` | `number` | — | What its foot and its top stand for. By default its own lowest and highest value. |
| `className` | `string` | — | On the whole: its width. On a sparkline its size (`h-8 w-24`). |

## Accessibility

- Every chart brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the chart.
- It is one stop for Tab and is read as a slider: the arrow keys go from row to row and say its values, Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.
- On a touch screen a tap reads and stays, and a finger that goes sideways reads along; one that goes up or down scrolls the page.
- The six colours are told apart with the common kinds of colour blindness, in light and dark, and never stand alone. What you draw in `children` is only for the eye: say it in words too.
- A sparkline without an `aria-label` is not read out: the number beside it says it.
- With reduced motion the marks fade in and the lens is at each point at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/chart
