<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassSankeyChart

> Where an amount comes from and where it goes: bands as wide as what flows in them. A pane of clear glass lies over a bar or a band and says how much it is.

```tsx
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'

const flows = [
  { from: 'Salary', to: 'Budget', value: 3200 },
  { from: 'Garden flat', to: 'Budget', value: 900 },
  { from: 'Budget', to: 'Home', value: 1750 },
  { from: 'Budget', to: 'Food', value: 780 },
  { from: 'Budget', to: 'Travel', value: 420 },
  { from: 'Budget', to: 'Savings', value: 1150 },
  { from: 'Home', to: 'Rent', value: 1300 },
  { from: 'Home', to: 'Power', value: 450 },
]

// It is drawn from the left on, once. Point at a name's bar or at a band, or tap it: a pane of clear glass lies
// over it, the bands that belong to it grow stronger, and beside it stands how much it is. Tab reaches it, and
// the arrow keys go from a bar to what flows out of it.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Where a month goes</figcaption>
      <GlassSankeyChart aria-label="Where a month goes" data={flows} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
    </figure>
  )
}
```

**Use it for**

- An amount that splits and comes together: money, energy, guests.
- Two to five steps, with a handful of things in each.

**Not for**

- One amount that only gets less from step to step: use Funnel Chart.
- The parts of one whole: use the ring of Chart.
- Steps and decisions without amounts: use Flow Diagram.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sankey-chart.json
```

## Usage

```tsx
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'

<GlassSankeyChart
  aria-label="A month's money"
  data={[
    { from: 'Salary', to: 'Budget', value: 3200 },
    { from: 'Budget', to: 'Rent', value: 1400 },
    { from: 'Budget', to: 'Food', value: 620 },
  ]}
/>
```

The things are found in the flows by their names. Each stands in the column after the last one that leads to it, and those that lead nowhere stand at the end. A flow that leads back to where it came from cannot be drawn this way: it is left out of the drawing, and is in the table for screen readers. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Colours, and new numbers

```tsx
'use client'

import { useState } from 'react'

import { GlassSankeyChart, type GlassSankeyNode } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const nodes: GlassSankeyNode[] = [
  { id: 'search', label: 'Search' },
  { id: 'friends', label: 'Friends', tone: 'orange' },
  { id: 'partners', label: 'Partners', tone: 'teal' },
  { id: 'asked', label: 'Asked for dates' },
  { id: 'booked', label: 'Booked' },
  { id: 'left', label: 'Left', tone: 'neutral' },
]

const flows = (season: 'spring' | 'summer') => {
  const [a, b, c, d, e, f, g, h] = season === 'spring' ? [420, 610, 260, 90, 180, 70, 540, 320] : [960, 540, 310, 60, 140, 160, 1170, 240]
  return [
    { from: 'search', to: 'asked', value: a },
    { from: 'search', to: 'left', value: b },
    { from: 'friends', to: 'asked', value: c },
    { from: 'friends', to: 'left', value: d },
    { from: 'partners', to: 'asked', value: e },
    { from: 'partners', to: 'left', value: f },
    { from: 'asked', to: 'booked', value: g, tone: 'green' as const },
    { from: 'asked', to: 'left', value: h, tone: 'neutral' as const },
  ]
}

// A band has the colour of what it comes from (or, where that has none, of what it goes to), unless it has one of its own. Change the season: every bar and
// every band goes over into its new size, and none passes another on its way.
export default function Demo() {
  const [season, setSeason] = useState<'spring' | 'summer'>('spring')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">How guests find us</h3>
        <GlassTabs
          aria-label="Season"
          size="sm"
          value={season}
          onValueChange={setSeason}
          options={[
            { value: 'spring', label: 'Spring' },
            { value: 'summer', label: 'Summer' },
          ]}
        />
      </div>
      <GlassSankeyChart aria-label="How guests find us" valueLabel="Guests" nodes={nodes} data={flows(season)} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

Say a `tone` in `nodes` and all that flows out of that thing has it (where it has none, a flow takes the tone of what it goes to); a flow can have one of its own. With new numbers everything goes to its new size on a spring, and nothing changes its order.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ from, to, value, tone?, color? }[]` | — | The flows. `value` may be `null`. Two between the same things are two bands. |
| `nodes` | `{ id, label?, tone?, color? }[]` | — | More about the things: a name to show in place of the one in `data`, a colour. Their order here says which stands first where no other has fewer crossings. |
| `tone` | `GlassChartTone` | `'blue'` | The colour of whatever has none of its own, one of Chart's nine. `color` is one of your own. |
| `height` | `number` | `280` | How tall it is, in px. The width is that of its place. |
| `amounts` | `boolean` | `true` | The amounts beside the names. In a narrow place they are only on the pane. |
| `inLabel` | `string` | `'In'` | What comes into a thing, on the pane, where that is not what goes out of it. `outLabel` (`Out`) is the other. |
| `ofSourceLabel` | `string` | `'Share'` | What a flow's share of all that leaves the same thing is called. |
| `fromLabel` | `string` | `'From'` | What a flow comes from, for screen readers. `toLabel` (`To`) is where it goes, and `valueLabel` (`Value`) stands over the amounts in the table. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the numbers are written. Shares are always per cent. |
| `locale` | `string` | `<html lang>` | The language of the numbers. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when no flow has an amount. |
| `active` | `string \| number \| null` | — | What is read: a thing by its name (or `id`), a flow by its place in `data`. `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings every flow with its amount and its share as a table for screen readers. Give it an `aria-label`: it names the table and the chart.
- It is one stop for Tab and is read as a slider: the arrow keys go from a thing to each flow out of it and on to the next thing, Home and End to the first and the last, and Escape puts the glass away.
- On a touch screen a tap reads and stays; a finger that goes up or down scrolls the page.
- On a page that is read from right to left it flows that way too.
- With reduced motion the drawing fades in and the glass is in each place at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/sankey-chart
