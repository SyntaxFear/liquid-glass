<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTreemap

> What a whole is made of, each part a tile as large as it counts, in groups if you like. A pane of clear glass goes to a tile and takes its size, and beside it stand its number and its shares.

```tsx
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const spent = [
  {
    label: 'House',
    children: [
      { label: 'Rent', value: 1150 },
      { label: 'Power', value: 140 },
      { label: 'Repairs', value: 95 },
      { label: 'Water', value: 38 },
    ],
  },
  {
    label: 'Food',
    children: [
      { label: 'Market', value: 420 },
      { label: 'Eating out', value: 210 },
      { label: 'Coffee', value: 64 },
    ],
  },
  {
    label: 'Travel',
    children: [
      { label: 'Trains', value: 180 },
      { label: 'A weekend in Batumi', value: 260 },
      { label: 'Bicycle', value: 45 },
    ],
  },
  {
    label: 'Rest',
    children: [
      { label: 'Books', value: 52 },
      { label: 'Cinema', value: 36 },
      { label: 'Gifts', value: 88 },
    ],
  },
]

// Each group has a colour, and each tile is as large as it counts. Point at one, or touch it: a pane of clear
// glass goes to it and takes its size, and beside it stand its number and its shares. Tab reaches it, and the
// arrow keys go from the largest to the smallest.
export default function Demo() {
  return (
    <figure className="w-full max-w-2xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Where the money went in October</figcaption>
      <GlassTreemap aria-label="Spent in October" data={spent} valueLabel="Spent" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
    </figure>
  )
}
```

**Use it for**

- Many parts of one whole: spending, a disk, the sales of a shop.
- Parts of parts: rent in house, trains in travel.
- Finding what takes the most room at a glance.

**Not for**

- Up to six parts: use Chart as a donut, which is easier to compare.
- Numbers that have to be compared closely: use Chart with bars, for lengths are read better than areas.
- Numbers under zero: a tile cannot be less than nothing.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/treemap.json
```

## Usage

```tsx
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
]

<GlassTreemap
  aria-label="Spent in October"
  data={spent}
  valueLabel="Spent"
  format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
/>
```

A part with `children` is a group: it is as large as they are together, and has a colour and its name over them. Groups inside a group are one tile, the sum of what is in them. What is nothing or less has no tile. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### Without groups, from one state to another

```tsx
'use client'

import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const DISKS = {
  before: { Photos: 214, Films: 168, Apps: 96, System: 42, Music: 38, Mail: 21, 'Old backups': 130, Bin: 54, Notes: 2 },
  after: { Photos: 214, Films: 40, Apps: 71, System: 42, Music: 38, Mail: 12, Notes: 2 },
}

// Without groups it is one colour, for the area says it all. Change to the other state: every tile goes to its
// new place and size, and one that is gone leaves its room to the rest.
export default function Demo() {
  const [at, setAt] = useState<'before' | 'after'>('before')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">What fills the disk</h3>
        <GlassTabs
          aria-label="State"
          size="sm"
          value={at}
          onValueChange={setAt}
          options={[
            { value: 'before', label: 'Before' },
            { value: 'after', label: 'After tidying' },
          ]}
        />
      </div>
      <GlassTreemap aria-label="What fills the disk" height={260} tone="teal" data={Object.entries(DISKS[at]).map(([label, value]) => ({ label, value }))} ofAllLabel="Of what is used" format={{ style: 'unit', unit: 'gigabyte' }} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

Without groups all tiles are one colour, `tone`, but for those with a colour of their own. In new data every tile goes to its new place and size on a spring: one with the same `label` in the same group is the same one.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `GlassTreemapNode[]` | — | The parts, in any order, each with a `label` and a `value`, or with `children`. At the first level also a `tone` or a `color`. |
| `tone` | `GlassChartTone` | `'blue'` | The colour of all of them where there are no groups. |
| `height` | `number` | `320` | How tall it is, in px. The width is that of its place. |
| `valueLabel, groupLabel` | `string` | `'Value', 'Group'` | What the numbers and the groups are, for the table a screen reader has. |
| `ofAllLabel, ofGroupLabel` | `string` | `'Of all', 'Of its group'` | What the two shares are called, on the pane and in the table. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the numbers are written. |
| `locale` | `string` | `<html lang>` | The language of numbers and shares. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when no part is more than nothing. |
| `active` | `number \| null` | — | The tile that is read, counted through all groups in the order of `data`; `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. To open one at a press, give the element round it an `onClick`: it opens the one that is active. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings its numbers and shares as a table for screen readers. Give it an `aria-label`: it names the table and the drawing.
- It is one stop for Tab and is read as a slider: the arrow keys go from the largest tile to the smallest, group by group, and say its number and its shares; Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.
- On a touch screen a tap reads and stays, and a finger that goes sideways, or that rested first, reads along; one that goes up or down at once scrolls the page.
- The words are in the colour of the page and not in that of their tile. A name with no room is left out there: the pane and the table have it.
- With reduced motion the tiles fade in and the lens is at each one at once. Without WebGL2 the lens is a plain pane, and the one beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/treemap
