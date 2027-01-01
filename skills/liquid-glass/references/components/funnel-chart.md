<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFunnelChart

> How many are left after each step, from the first visit to the booking. A pane of clear glass lies over a step and says its share of the first one and of the one before.

```tsx
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'

const steps = [
  { label: 'Opened the page', value: 12400 },
  { label: 'Picked dates', value: 5180 },
  { label: 'Chose a room', value: 2960 },
  { label: 'Paid', value: 1240 },
]

// The bars open from their middle, once. Point at a row, or tap it: a pane of clear glass lies over it, and
// under it stands how many were left, of the first step and of the one before. Tab reaches it, and the arrow
// keys go from step to step.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">From a visit to a booking</figcaption>
      <GlassFunnelChart aria-label="From a visit to a booking" data={steps} xLabel="Step" valueLabel="Guests" />
    </figure>
  )
}
```

**Use it for**

- People or things that go through steps in one order, and get fewer: a visit, a choice, a booking.
- Where most of them are lost, at a glance.
- Three to eight steps.

**Not for**

- Things of which none comes from the other: use Chart with bars.
- The parts of a whole: use the ring of Chart.
- Which step someone is at now: use Stepper.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/funnel-chart.json
```

## Usage

```tsx
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'

<GlassFunnelChart
  aria-label="From a visit to a booking"
  data={[
    { label: 'Opened the page', value: 12400 },
    { label: 'Picked dates', value: 5180 },
    { label: 'Booked', value: 1240 },
  ]}
/>
```

The steps stand in your order and are not sorted. The widest bar is the largest number, which need not be the first. A step whose number is missing (`null`) is a dash with no bar. Needs UI SDK's packages (`@ui-sdk/core` and `@ui-sdk/react`).

## Examples

### A step that stands out, and new numbers

```tsx
'use client'

import { useState } from 'react'

import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const WEEKS = {
  before: [
    { label: 'Invited', value: 860 },
    { label: 'Opened the letter', value: 512 },
    { label: 'Answered', value: 148, tone: 'orange' as const },
    { label: 'Came', value: 131 },
  ],
  after: [
    { label: 'Invited', value: 840 },
    { label: 'Opened the letter', value: 596 },
    { label: 'Answered', value: 402 },
    { label: 'Came', value: 344 },
  ],
}

// The step that loses the most has a colour of its own: the one place where a second colour says something.
// Change it: every bar goes over into its new width.
export default function Demo() {
  const [shown, setShown] = useState<'before' | 'after'>('before')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Summer party</h3>
        <GlassTabs
          aria-label="Letter"
          size="sm"
          value={shown}
          onValueChange={setShown}
          options={[
            { value: 'before', label: 'Old letter' },
            { value: 'after', label: 'New letter' },
          ]}
        />
      </div>
      <GlassFunnelChart aria-label="Summer party, from the invitation to the door" data={WEEKS[shown]} xLabel="Step" valueLabel="People" height={200} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

All steps have one colour, for they are the same people. A `tone` on one of them points at it. New numbers go to their places on a spring.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label, value, tone?, color? }[]` | — | The steps, from the first to the last. `value` may be `null`; `tone` and `color` are for a step that is to stand out. |
| `tone` | `GlassChartTone` | `'blue'` | The colour of all steps, one of Chart's nine. `color` is one of your own. |
| `height` | `number` | — | How tall it is, in px. By default 56 a step. The width is that of its place. |
| `shares` | `boolean` | `true` | The share of the first step beside each number. In a narrow place it is only on the pane. |
| `ofFirstLabel` | `string` | `'Of the first'` | What a step's share of the first one is called, on the pane and in the table. |
| `ofPreviousLabel` | `string` | `'Of the one before'` | What its share of the step before is called. |
| `valueLabel` | `string` | `'Value'` | What the numbers are (`Guests`), over their column in the table a screen reader has. |
| `xLabel` | `string` | — | What the steps are (`Step`), over the first column of that table. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the numbers are written: `{ maximumFractionDigits: 0 }` for people, where they may come with a fraction. Shares are always per cent. |
| `locale` | `string` | `<html lang>` | The language of the numbers. |
| `empty` | `ReactNode` | `'Nothing here'` | What is said when no step has a number. |
| `active` | `number \| null` | — | The step that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know. It is `null` again once the pointer leaves or a press lands elsewhere: for a button that acts on it, keep the last one yourself. |
| `className` | `string` | — | On the whole: its width. |

## Accessibility

- It brings its numbers and both shares as a table for screen readers. Give it an `aria-label`: it names the table and the chart.
- It is one stop for Tab and is read as a slider: the arrow keys go from step to step and say its number and its shares, Home and End to the first and the last, and Escape puts the glass away.
- On a touch screen a tap reads and stays; a finger that goes up or down scrolls the page.
- A step in a colour of its own should say why in words too.
- With reduced motion the bars fade in and the glass is at each step at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.

Source: https://liquidglasskit.vercel.app/docs/funnel-chart
