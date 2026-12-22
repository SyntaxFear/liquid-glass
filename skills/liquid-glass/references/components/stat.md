<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassStat

> One figure that matters: what it is, how much, and which way it goes. Its digits roll to a new value, an arrow says up or down, and the colour says whether that is good.

```tsx
'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const
const spans = {
  week: { nights: 214, nightsBy: 0.06, income: 18420, incomeBy: 0.112, off: 9, offBy: 0.5, line: [22, 31, 28, 35, 30, 41, 27] },
  month: { nights: 962, nightsBy: 0.124, income: 80310, incomeBy: 0.087, off: 31, offBy: -0.08, line: [180, 205, 198, 240, 232, 268] },
  year: { nights: 9870, nightsBy: 0.21, income: 812600, incomeBy: 0.264, off: 402, offBy: -0.115, line: [410, 520, 760, 1080, 1240, 980, 1310, 1420] },
}

// Choose another span: every digit rolls to its new value, up for more and down for less. The arrow says
// which way a figure went and the colour whether that is good: fewer cancelled is green.
export default function Demo() {
  const [span, setSpan] = useState<keyof typeof spans>('month')
  const now = spans[span]
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <GlassStatGroup aria-label={`This ${span}`}>
        <GlassStat label="Nights booked" value={now.nights} change={now.nightsBy} note={`from last ${span}`} chart={<GlassSparkline data={now.line} className="h-7 w-14" />} />
        <GlassStat label="Income" value={now.income} format={euros} change={now.incomeBy} note={`from last ${span}`} />
        <GlassStat label="Cancelled" value={now.off} change={now.offBy} goodWhen="down" note={`from last ${span}`} />
      </GlassStatGroup>
      <GlassTabs
        aria-label="Span"
        value={span}
        onValueChange={setSpan}
        options={[
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
          { value: 'year', label: 'Year' },
        ]}
      />
    </div>
  )
}
```

**Use it for**

- The few figures someone opens a page for: income, bookings, what is still open.
- A figure beside the same one from before.

**Not for**

- How a figure went over time, to be read off: use Chart. A Sparkline beside a Stat only shows its shape.
- A number that makes a show of itself on a landing page: use Number Ticker.
- Many figures to compare: use Table.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/stat.json
```

The code on this page also uses Chart and Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/chart.json https://liquidglass.onemorethink.dev/r/tabs.json
```

## Usage

```tsx
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

<GlassStatGroup aria-label="This month">
  <GlassStat label="Nights booked" value={962} change={0.124} note="from last month" />
  <GlassStat label="Income" value={80310} format={{ style: 'currency', currency: 'EUR' }} />
  <GlassStat label="Cancelled" value={31} change={-0.08} goodWhen="down" />
  <GlassStat label="Guests" value={612} chart={<GlassSparkline data={weeks} area />} />
</GlassStatGroup>
```

A group puts them one to four across, by the room it has itself and not by the window, with hairlines only between them: about 150 px for each, and more for a long figure. Figures too long for one row stand two across, or one under the other. `change` is a share, 0.12 for 12%; write something else with `changeFormat`. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`), which the language of the page is read with; the install command adds them.

## Examples

### On glass

```tsx
import { HugeiconsIcon } from '@hugeicons/react'
import { DropletIcon, MountainIcon } from '@hugeicons/core-free-icons'

import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

// Over a picture the group lies on one pane of glass, and good or bad is a disc behind the arrow. Four
// figures: side by side where there is room, two and two on a phone, and the hairlines go where they are.
export default function Demo() {
  return (
    <div className="relative flex h-80 w-full max-w-2xl items-end overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3">
      <div aria-hidden className="absolute top-8 right-20 size-20 rounded-full bg-[#fde68a]" />
      <div aria-hidden className="absolute -bottom-44 -left-10 size-96 rounded-full bg-[#0f766e]" />
      <div aria-hidden className="absolute -right-16 -bottom-56 size-[28rem] rounded-full bg-[#134e4a]" />
      <GlassStatGroup variant="glass" size="sm" aria-label="Yesterday on the trail" className="relative">
        <GlassStat label="Walked" value={18.4} format={{ style: 'unit', unit: 'kilometer' }} change={0.09} />
        <GlassStat icon={<HugeiconsIcon icon={MountainIcon} />} label="Climbed" value={940} format={{ style: 'unit', unit: 'meter' }} change={0.22} />
        <GlassStat icon={<HugeiconsIcon icon={DropletIcon} />} label="Water" value={1.8} format={{ style: 'unit', unit: 'liter' }} change={-0.14} />
        <GlassStat label="Resting pulse" value={58} change={-0.03} goodWhen="down" />
      </GlassStatGroup>
    </div>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

`variant="glass"` lays the whole group on one GlassCard, for over a picture. Coloured words would not read over every picture, so there good and bad is a disc behind the arrow.

### Sizes, and what is not there yet

```tsx
'use client'

import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat } from '@/components/liquid-glass/glass-stat'

const minutes = (value: number) => `${Math.floor(value / 60)} min ${value % 60} s`

// One alone, large, with a line of the year beside it. Under it the smaller ones: a figure written by a
// function, one that has not moved, and one there is none of yet.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-9">
      <GlassStat size="lg" label="Guests this year" value={6120} change={0.18} note="from 2025" chart={<GlassSparkline data={[210, 260, 420, 610, 780, 640, 820, 910]} area className="h-14 w-40" />} />
      <div className="flex flex-wrap justify-between gap-6">
        <GlassStat size="sm" label="To first answer" value={258} format={minutes} change={-0.31} goodWhen="down" />
        <GlassStat size="sm" label="Guides" value={24} change={0} note="from May" />
        <GlassStat size="sm" label="Rating" value={null} note="After ten reviews" />
      </div>
    </div>
  )
}
```

One that stands alone is a list of its own. `format` may be a function, a `value` of `null` is a dash that a screen reader hears as "No data", and a change that rounds to nothing is no change.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | What the figure is of. |
| `value` | `number \| null` | — | The figure, on drums that roll to it (GlassCounter). `null`: there is none yet. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How it is written. |
| `change` | `number \| null` | — | How far it has moved: 0.12 for 12% up, -0.05 for 5% down. |
| `changeFormat` | `NumberFormatOptions \| (value) => string` | — | How the change is written, without its sign, which the arrow says. By default a percentage with one decimal at most. |
| `goodWhen` | `'up' \| 'down'` | `'up'` | Which way is good news, and green. |
| `note` | `ReactNode` | — | After the change, what it is on: "from last month". |
| `icon` | `ReactNode` | — | Before the label. |
| `chart` | `ReactNode` | — | Beside the figure, or under it where there is no room: a GlassSparkline. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The figure at 20, 28 or 40 px. In a group, the group's. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `glass`: on a GlassCard. In a group, the group's. |
| `locale` | `string` | — | The language of the numbers. By default the page's. |
| `upLabel / downLabel / sameLabel` | `string` | `'Up' / 'Down' / 'No change'` | What a screen reader says for the arrow. |
| `emptyLabel` | `string` | `'No data'` | What it says where there is no figure. |
| `GlassStatGroup columns` | `1 \| 2 \| 3 \| 4` | — | The most that stand side by side, where there is room. By default by how many there are, so that none is left alone in a row where it can be helped. |
| `GlassStatGroup size / variant` | `'sm' \| 'md' \| 'lg' / 'plain' \| 'glass'` | — | For all of them; `glass` is one card. |
| `className` | `string` | — | On the whole of it: its width, its place. |

## Accessibility

- A `<dl>`: each label with its figure and its change. Give a group an `aria-label` that says what the figures are of.
- The change is read in words, "Up 12.4% from last month", and never told by colour alone.
- With reduced motion a new number is simply there. Without WebGL2 the card is a plain frosted panel.

Source: https://liquidglass.onemorethink.dev/docs/stat
