<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassScatterPlot

> Two numbers of a great many things, a point each, to see whether they go together. A round lens goes to the nearest point, and beside it stand its name and its numbers.

```tsx
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'

const NAMES = ['Mill', 'Orchard', 'Harbour', 'Attic', 'Garden', 'Tower', 'Barn', 'Bridge', 'Willow', 'Corner', 'Chapel', 'Meadow', 'Terrace', 'Boathouse', 'Lantern', 'Stone', 'Cedar', 'Station', 'Vineyard', 'Loft', 'Pear', 'Summit', 'Pier', 'Quiet']
const houses = NAMES.map((name, i) => {
  const km = Math.round((0.3 + 9 * ((i * 0.618) % 1)) * 10) / 10
  const place = i % 3 === 0 ? 'By the water' : i % 3 === 1 ? 'In town' : 'In the hills'
  return { name: `${name} House`, km, place, price: Math.round(190 - 13 * km + (i % 3 === 0 ? 48 : i % 3 === 1 ? 6 : -14) + 22 * Math.sin(i * 2.1)) }
})

// Each place has a colour and a shape. Point near a house, or touch it: a round lens goes to the nearest one,
// and beside it stand its name and its numbers. Tab reaches it, and the arrow keys go from the nearest
// to the centre to the farthest.
export default function Demo() {
  return (
    <figure className="w-full max-w-2xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Is it dearer near the centre?</figcaption>
      <GlassScatterPlot
        aria-label="Houses by their distance to the centre and their price"
        data={houses}
        x="km"
        xLabel="Distance to the centre"
        xFormat={{ style: 'unit', unit: 'kilometer' }}
        y="price"
        yLabel="A night"
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        label="name"
        group="place"
        groupLabel="Where"
      />
    </figure>
  )
}
```

**Use it for**

- Whether two numbers go together: price and distance, age and weight, time and marks.
- Finding the odd one: a point that stands far from the rest.
- A third number as the size of a bubble, for up to about thirty things.

**Not for**

- One number over time: use Chart with a line.
- One number for each of a few things: use Chart with bars, for lengths are easier to compare.
- So many points that they lie on each other everywhere: count them in squares with Heatmap.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scatter-plot.json
```

## Usage

```tsx
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'

const houses = [
  { km: 2.4, price: 140, name: 'Mill House', place: 'In town' },
  { km: 0.9, price: 210, name: 'Pier House', place: 'By the water' },
  { km: 7.8, price: 65, name: 'Summit House', place: 'In the hills' },
]

<GlassScatterPlot
  aria-label="Houses by distance and price"
  data={houses}
  x="km"
  xLabel="Distance"
  y="price"
  yLabel="A night"
  label="name"
  group="place"
/>
```

Both scales have round numbers and begin at zero, unless that would press the points into a corner. A point with no `x` or no `y` is left out. Several on the same spot are named together on the pane. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Bubbles, and a line of your own

```tsx
'use client'

import { useState } from 'react'

import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type City = { city: string; nights: number; stars: number; houses: number }

const YEARS: Record<'2025' | '2026', City[]> = {
  2025: [
    { city: 'Tbilisi', nights: 3.1, stars: 4.6, houses: 420 },
    { city: 'Batumi', nights: 4.8, stars: 4.1, houses: 260 },
    { city: 'Mestia', nights: 2.2, stars: 4.8, houses: 34 },
    { city: 'Kutaisi', nights: 1.6, stars: 4.2, houses: 88 },
    { city: 'Sighnaghi', nights: 1.9, stars: 4.7, houses: 41 },
    { city: 'Borjomi', nights: 3.4, stars: 4.3, houses: 57 },
  ],
  2026: [
    { city: 'Tbilisi', nights: 3.6, stars: 4.7, houses: 510 },
    { city: 'Batumi', nights: 5.4, stars: 4.4, houses: 340 },
    { city: 'Mestia', nights: 3.1, stars: 4.8, houses: 62 },
    { city: 'Kutaisi', nights: 2.4, stars: 4.3, houses: 120 },
    { city: 'Sighnaghi', nights: 2.2, stars: 4.8, houses: 55 },
    { city: 'Borjomi', nights: 3.3, stars: 4.1, houses: 60 },
    { city: 'Telavi', nights: 2.7, stars: 4.5, houses: 48 },
  ],
}
/** The marks of all the cities together, each as much as it has houses. */
const mean = (cities: City[]) => cities.reduce((sum, { stars, houses }) => sum + stars * houses, 0) / cities.reduce((sum, { houses }) => sum + houses, 0)

// A third number is the area of a bubble. Change the year: every city goes to its new place, because it has the
// same name, and one that is new grows there. The line across is drawn by the demo, with `children`.
export default function Demo() {
  const [year, setYear] = useState<'2025' | '2026'>('2025')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Stays by city</h3>
        <GlassTabs
          aria-label="Year"
          size="sm"
          value={year}
          onValueChange={setYear}
          options={[
            { value: '2025', label: '2025' },
            { value: '2026', label: '2026' },
          ]}
        />
      </div>
      <GlassScatterPlot aria-label="Cities by nights, marks and number of houses" data={YEARS[year]} x="nights" xLabel="Nights a stay" xMin={0} xMax={6} y="stars" yLabel="Marks out of five" min={3.8} max={5} size="houses" sizeLabel="Houses" label="city">
        {({ left, right, y }) => <path d={`M${left} ${y(mean(YEARS[year]))}H${right}`} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="4 4" />}
      </GlassScatterPlot>
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

`size` makes the points bubbles whose area is the number. In new data a point with the same `label` is the same one and goes to its new place on a spring. What you return from `children` is drawn over the points in SVG: it is given `x(value)`, `y(value)` and the edges of the drawing.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `Row[]` | — | The things, in any order. |
| `x, y` | `keyof Row \| (row) => number` | — | The number along the lower axis, and the one up the other. |
| `size` | `keyof Row \| (row) => number` | — | A third number, told by the area of the point. Without it all are alike. |
| `label` | `keyof Row \| (row) => string` | — | What a point is, over its numbers on the pane. |
| `group` | `keyof Row \| (row) => string` | — | What it belongs to: each has a colour and a shape. |
| `groups` | `{ key, label?, tone?, color? }[]` | — | The groups in their order, with names and colours. Without it they come as in `data`. |
| `xLabel, yLabel` | `string` | `'x', 'y'` | What the numbers are called: at the axes if you give them, on the pane and in the table. |
| `sizeLabel, groupLabel` | `string` | `'Size', 'Group'` | The same for the size, and for the groups in the table. |
| `format, xFormat, sizeFormat` | `NumberFormatOptions \| (value) => string` | — | How the upright numbers, the lower ones and the sizes are written. |
| `locale` | `string` | `<html lang>` | The language of the numbers. |
| `min, max, xMin, xMax` | `number` | — | The scales take in at least these values. They never cut the data. |
| `height` | `number` | `280` | How tall the drawing is with its numbers, in px. The width is that of its place. |
| `legend` | `boolean` | — | The names of the groups over the drawing. On its own: where there is more than one. |
| `children` | `(area) => ReactNode` | — | SVG of your own over the points: a line through them, a field. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when no point has both numbers. |
| `active` | `number \| null` | — | The point that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the plot.
- It is one stop for Tab and is read as a slider: the arrow keys go from point to point along the lower axis and say each one, Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.
- On a touch screen a tap reads the nearest point and stays, and a finger that goes sideways, or that rested first, reads along; one that goes up or down at once scrolls the page.
- Groups differ in shape and not only in colour. There are six shapes and six colours: more groups than that begin again with the shapes and are grey.
- With reduced motion the points fade in and the lens is at each one at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/scatter-plot
