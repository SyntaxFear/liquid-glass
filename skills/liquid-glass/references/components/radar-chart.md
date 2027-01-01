<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassRadarChart

> Several measures of one thing as a shape around a middle: marks out of ten, or the months of a year. A clear lens goes along its outline and says what each corner is.

```tsx
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'

const marks = [
  { of: 'Quiet', house: 8.4 },
  { of: 'Kitchen', house: 7.1 },
  { of: 'Beds', house: 9.2 },
  { of: 'Garden', house: 6.3 },
  { of: 'Way there', house: 5.2 },
  { of: 'Hosts', house: 9.6 },
]

// The shape opens from its middle, once. Move the pointer around it, or slide a finger: the lens goes along
// its outline from corner to corner, and the pane beside it rolls to what guests gave for that. Tab reaches
// it, and the arrow keys go round.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">What guests say of the lake house</figcaption>
      <GlassRadarChart aria-label="What guests say of the lake house, out of ten" data={marks} x="of" xLabel="Mark for" series={[{ key: 'house', label: 'Lake house' }]} max={10} />
    </figure>
  )
}
```

**Use it for**

- What a thing is good at and what not: four to ten marks on the same scale.
- Two or three things side by side, where the shape says more than each number.
- What goes round and begins again: the months of a year, the hours of a day.

**Not for**

- Which is the largest: use Chart with bars. A length is read off better than a distance from a middle.
- Measures of different kinds, such as a price and a distance: use Table.
- More than three shapes: they hide each other. Use a chart for each.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radar-chart.json
```

## Usage

```tsx
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'

const marks = [
  { of: 'Quiet', lisbon: 8.4, porto: 6.9 },
  { of: 'Kitchen', lisbon: 7.1, porto: 8.8 },
  { of: 'Beds', lisbon: 9.2, porto: 7.5 },
  { of: 'Garden', lisbon: 6.3, porto: null },
]

<GlassRadarChart
  aria-label="What guests say, out of ten"
  data={marks}
  x="of"
  series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
  max={10}
/>
```

A row is a spoke, from the top clockwise, and a series is a shape. Rows, series and numbers are said as in Chart. Every spoke has the same scale from the middle out: say `max` where the best there can be is known, or the best of the data stands near the rim and looks like it. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Two shapes, and one that is open

```tsx
'use client'

import { useState } from 'react'

import { GlassRadarChart, type GlassRadarChartProps } from '@/components/liquid-glass/glass-radar-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Month = { month: string; tbilisi: number; batumi: number | null }

const series: GlassRadarChartProps<Month>['series'] = [
  { key: 'tbilisi', label: 'Tbilisi' },
  { key: 'batumi', label: 'Batumi' },
]
const year = (tbilisi: number[], batumi: (number | null)[]): Month[] =>
  tbilisi.map((share, i) => ({ month: new Date(Date.UTC(2026, i, 1)).toLocaleDateString('en', { month: 'short', timeZone: 'UTC' }), tbilisi: share, batumi: batumi[i] }))

const YEARS = {
  2025: year([0.52, 0.5, 0.58, 0.66, 0.74, 0.7, 0.62, 0.6, 0.76, 0.8, 0.6, 0.64], [null, null, 0.2, 0.31, 0.48, 0.74, 0.92, 0.95, 0.66, 0.35, 0.18, null]),
  2026: year([0.6, 0.57, 0.63, 0.72, 0.8, 0.78, 0.7, 0.68, 0.83, 0.86, 0.69, 0.75], [0.22, 0.24, 0.3, 0.42, 0.6, 0.85, 0.97, 0.98, 0.77, 0.47, 0.28, 0.31]),
}

// Twelve months make a round year. Change it: the shapes go over into the other year. In 2025 the house in
// Batumi was shut over the winter, so its shape stays open there and has no fill. The lens keeps to whichever
// of the two is further out.
export default function Demo() {
  const [shown, setShown] = useState<'2025' | '2026'>('2025')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Beds taken</h3>
        <GlassTabs
          aria-label="Year"
          size="sm"
          value={shown}
          onValueChange={setShown}
          options={[
            { value: '2025', label: '2025' },
            { value: '2026', label: '2026' },
          ]}
        />
      </div>
      <GlassRadarChart aria-label={`Beds taken in ${shown}, by house`} data={YEARS[shown]} x="month" xLabel="Month" series={series} max={1} format={{ style: 'percent' }} height={320} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

New values go to their places on a spring. A value that is missing (`null`) leaves its shape open there, and an open shape has no fill. Each shape has its own dash as well as its own colour.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Row[]` | — | The rows, a spoke each, from the top clockwise. Three or more make a shape. |
| `series` | `{ key, label?, tone?, color? }[]` | — | The shapes: the field with its numbers, its name and its colour, as in Chart. |
| `x` | `keyof Row \| (row) => string \| number` | — | What a row is of, written at the end of its spoke on two lines at most. |
| `min` | `number` | — | The value in the middle, where that is to be under 0. By default 0, or less where there is less; one over 0 changes nothing. |
| `max` | `number` | — | The value at the rim: `10` for marks out of ten. By default a round number over the highest. |
| `height` | `number` | `280` | How tall it is with the names around it, in px. The width is that of its place. |
| `legend` | `boolean` | — | The names of the shapes over it. By default where there is more than one. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How numbers are written. With options, the scale shortens its own. |
| `locale` | `string` | `<html lang>` | The language of the numbers. |
| `xLabel` | `string` | — | What the rows are of (`Mark for`), for the table a screen reader has. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when no row has a value. |
| `active` | `number \| null` | — | The row that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the chart.
- It is one stop for Tab and is read as a slider: the arrow keys go from spoke to spoke and say its values, Home and End to the first and the last, and Escape puts the lens away.
- On a touch screen a tap reads and stays. A finger that rests reads, and then goes round; one that goes up or down at once scrolls the page.
- Shapes differ in their dash and not only in colour.
- With reduced motion the shapes fade in and the lens is at each spoke at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/radar-chart
