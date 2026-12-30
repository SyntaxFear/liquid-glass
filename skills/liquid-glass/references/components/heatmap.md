<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassHeatmap

> Numbers on a grid as steps of one colour: hours by weekday, or a year of days. A clear lens goes over the cells and says what each one is.

```tsx
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hours = Array.from({ length: 14 }, (_, i) => `${i + 9}:00`)

/** Guests in a museum: a little rush at noon, a larger one in the afternoon, more at the weekend. It is shut on Monday, and closes early on Sunday. */
const guests = days.map((_, day) =>
  hours.map((_, i) => {
    if (day === 0 || (day === 6 && i > 9)) return null
    const rush = 60 * Math.exp(-((i - 3) ** 2) / 4) + 95 * Math.exp(-((i - 7) ** 2) / 8)
    return Math.max(0, Math.round(rush * (day > 4 ? 1.6 : 1) + 9 * Math.sin(day * 2.3 + i * 1.7) - 3))
  }),
)

// Move over the grid: the lens glides from cell to cell and the number rolls on the pane beside it. With
// Tab it is reached by the keyboard too, and the arrow keys go all four ways. On Monday the museum is
// shut: an empty frame, which is not the same as nobody.
export default function Demo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <h3 className="text-[17px] leading-6 font-semibold">Guests by the hour</h3>
      <GlassHeatmap aria-label="Guests by the hour" rows={days} columns={hours} data={guests} emptyLabel="Closed" />
    </div>
  )
}
```

**Use it for**

- A number for every pair of two things: a weekday and an hour, a place and a month.
- What someone did on each day of a year (`GlassHeatmapDays`).
- A great many values where the pattern matters, and not each number.

**Not for**

- One thing over time, or sizes to compare: use Chart. A length is read off better than a colour.
- Numbers that are looked up one by one: use Table.
- Picking a day: use Calendar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/heatmap.json
```

> The dates come from UI SDK, so Heatmap needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'

<GlassHeatmap
  aria-label="Guests by the hour"
  rows={['Mon', 'Tue', 'Wed']}
  columns={['9:00', '10:00', '11:00']}
  data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]}
/>

<GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }]} missing={0} />
```

The colours are those of Chart, in five steps. A cell with no value is an empty frame, and zero is the palest step: nobody came is not the same as nobody counted.

## Examples

### A year of days

```tsx
'use client'

import { useState } from 'react'

import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

/** Kilometres on foot, on the days there were any: more in summer, and at the weekend. */
const walks = Array.from({ length: 730 }, (_, i) => {
  const date = new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10)
  const season = 5 + 4 * Math.sin(((i - 100) / 365) * 2 * Math.PI)
  const luck = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
  return { date, value: luck < 0.3 ? 0 : Math.round(season * luck * (i % 7 > 4 ? 2 : 1) * 10) / 10 }
}).filter(({ value }) => value > 0)

// A year of days, a column a week. Only the days with a walk are in the data, so `missing={0}` says what
// the others are. On a phone the grid scrolls sideways and starts at its newest end; a tap reads a day.
export default function Demo() {
  const [year, setYear] = useState<'2025' | '2026'>('2026')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Walks</h3>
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
      <GlassHeatmapDays aria-label={`Walks in ${year}`} tone="green" data={walks} from={`${year}-01-01`} to={`${year}-12-31`} missing={0} format={{ style: 'unit', unit: 'kilometer' }} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

`GlassHeatmapDays` takes a list of days and makes a column of each week. Where the list has only the days with something in them, `missing={0}` says what the others are. A year that is wider than its place scrolls sideways and starts at its newest end.

### Over and under zero

```tsx
import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const places = ['Batumi', 'Tbilisi', 'Gudauri', 'Mestia']
const degrees = [
  [6, 6, 8, 12, 16, 20, 23, 23, 20, 16, 12, 8],
  [2, 4, 8, 13, 18, 22, 25, 25, 20, 14, 8, 4],
  [-10, -10, -6, 0, 5, 9, 12, 12, 8, 3, -3, -8],
  [-6, -4, 1, 7, 12, 15, 18, 18, 13, 8, 2, -4],
]

// Values on both sides of zero take two colours by themselves: here the blue is frost and the orange is
// warmth, the further from zero the stronger. `tone` is over the middle, `belowTone` under it.
export default function Demo() {
  return (
    <GlassPanel className="flex w-full max-w-2xl flex-col gap-5 p-6">
      <h3 className="text-[17px] leading-6 font-semibold">Mean temperature</h3>
      <GlassHeatmap aria-label="Mean temperature" rows={places} columns={months} data={degrees} tone="orange" belowTone="blue" format={{ style: 'unit', unit: 'celsius' }} />
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

With values on both sides of zero there are two colours, and both get stronger away from it. `middle` puts that point elsewhere, on a target or a mean; `middle={null}` keeps one colour.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `(number \| null)[][]` | — | A list for each row, with a number for each column; `null` where there is none. |
| `rows` | `string[]` | — | The names of the rows, from the top down. |
| `columns` | `string[]` | — | The names of the columns. Where there is no room for all of them, as many as fit are written. |
| `GlassHeatmapDays data` | `{ date, value }[]` | — | The days that have a value, in any order, each as `2026-10-12`. |
| `GlassHeatmapDays from` | `string` | — | The first day, and `to` the last. By default the earliest and the latest in `data`. |
| `GlassHeatmapDays missing` | `number \| null` | `null` | The value of a day that is not in `data`: `0` for a list of what was done, `null` where nobody looked. |
| `GlassHeatmapDays weekStartsOn` | `number` | — | The first day of a week, from 0 (Sunday) to 6. By default the language's. |
| `GlassHeatmapDays …` | `GlassHeatmap props` | — | All of those below. |
| `tone` | `GlassChartTone` | `'blue'` | Its colour, one of Chart's nine. `color` is one of your own. |
| `belowTone` | `GlassChartTone` | `'orange'` | The colour of what lies under `middle`. `belowColor` is one of your own. |
| `middle` | `number \| null` | — | The value from which two colours go apart. By default zero, where there are values on both sides of it; `null` keeps one colour. |
| `steps` | `number` | `5` | How many steps a colour has, from 2 to 9. |
| `min` | `number` | — | The value of the palest step. By default the lowest there is, or zero where that is near. |
| `max` | `number` | — | The value of the full colour. By default the highest there is. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How values are written, on the pane, in the legend and in the table. |
| `locale` | `string` | — | The language of numbers and dates. By default the page's. |
| `legend` | `boolean` | `true` | The steps and what they go from and to, under the grid. |
| `emptyLabel` | `string` | `'No data'` | What is said of a cell with no value. |
| `empty` | `ReactNode` | `'Nothing here'` | What stands there when no cell has a value. |
| `active` | `{ row, column } \| null` | — | The cell that is read; with `GlassHeatmapDays` a date. `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `className` | `string` | — | On the whole: its width (that of its place by default). |

## Accessibility

- It brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the grid.
- It is one stop for Tab and is read as a slider: the arrow keys go all four ways, Home and End to the ends of a row, Page Up and Page Down to the ends of a column, with Ctrl to the first and the last cell, and Escape puts the lens away.
- On a touch screen a tap reads and stays. A finger that goes sideways reads along, or scrolls a grid that is wider than its place.
- The steps differ in strength and not only in hue, and each value is on the pane and in the table. The palest ones are faint on purpose: do not let a colour alone say something that has to be known.
- With reduced motion the lens is at each cell at once. Without WebGL2 it is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/heatmap
