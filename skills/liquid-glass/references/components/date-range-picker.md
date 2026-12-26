<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDateRangePicker

> From one day to another, in one field. Type both dates, or open two months side by side: press the first day and a band stretches from it to the pointer until the last one is pressed.

```tsx
'use client'

import { useState } from 'react'

import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const COLS = 15
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the calendar, then the first day, and move: a band stretches from it to the pointer, and the field
// and the count of nights say how far. Press the last day and it is chosen. Or type both dates.
// On a phone there is one month, and it comes up in a sheet.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [stay, setStay] = useState<GlassDateRange | null>(null)
  return (
    <div className="relative isolate flex h-[34rem] w-full max-w-[38rem] justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-[22rem] max-w-full">
        <GlassField name="stay">
          <GlassFieldLabel>Your stay</GlassFieldLabel>
          <GlassDateRangePicker value={stay} onValueChange={setStay} nights size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- A stay, a trip, a leave: the first day and the last belong together, and what lies between them matters.
- The period of a report, with the ranges people ask for as `presets` (Last 7 days, This month).

**Not for**

- One date: use Date Picker.
- Two dates that have nothing to do with each other: use two Date Pickers.
- A range that is always in view: use Calendar with `mode="range"`.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-range-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the parts that are typed, the range and its rules, what the form gets, the popup and its focus, and the ARIA) comes from UI SDK's Date Input and Date Picker, so Date Range Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const [stay, setStay] = useState<GlassDateRange | null>(null)

<GlassField name="stay">
  <GlassFieldLabel>Your stay</GlassFieldLabel>
  <GlassDateRangePicker value={stay} onValueChange={setStay} minDays={2} nights />
</GlassField>
```

In Next.js with Cache Components, put it in a `<Suspense>`: today is only known when the page is asked for.

The value is `["2026-10-16", "2026-10-20"]`, both days in it, or `null`: a range is whole or it is not, and with one date typed there is none yet. While it is being chosen the field and the count of nights say how far it goes. Shut half way, it is the range it was. Without a Field around it, give it an `aria-label`.

## Examples

### For a report

```tsx
'use client'

import { addDays, addMonths, startOfMonth } from '@ui-sdk/react/date'

import { GlassDateRangePicker, type GlassDateRangePreset } from '@/components/liquid-glass/glass-date-range-picker'

const presets: GlassDateRangePreset[] = [
  { label: 'Last 7 days', value: (today) => [addDays(today, -6), today] },
  { label: 'Last 30 days', value: (today) => [addDays(today, -29), today] },
  { label: 'This month', value: (today) => [startOfMonth(today), today] },
  { label: 'Last month', value: (today) => [addMonths(startOfMonth(today), -1), addDays(startOfMonth(today), -1)] },
]

// For a report: the ranges people ask for stand over the months, and nothing after today can be chosen.
// `today` is given here; left out, it is the visitor's own.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-full max-w-[38rem] items-start justify-center">
      <GlassDateRangePicker aria-label="Period of the report" defaultValue={['2026-10-06', '2026-10-12']} today="2026-10-12" max="2026-10-12" presets={presets} />
    </div>
  )
}
```

A preset says its range from the day it is, so it is right tomorrow too; one that breaks a rule (`min`, `max`, `minDays`, `maxDays`, a day that is taken) is turned off. Where `max` is today, its month is the last of those shown.

The form gets both days: under `startName` and `endName`, or one after the other under `name`. Under 640 px there is one month, and on a phone it comes up in a Sheet.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `[string, string] \| null` | — | The first day and the last, both in the range. `null` is none. |
| `defaultValue` | `[string, string] \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: [string, string] \| null) => void` | — | Called once the range is whole, and with `null` when it no longer is. |
| `presets` | `{ label, value }[]` | — | Buttons over the calendar that choose at once. `value` is a range, or a function that is given today and returns one. |
| `minDays / maxDays` | `number` | — | The fewest and the most days, both ends counted: two nights are 3. |
| `min / max` | `string` | — | The earliest and the latest day. |
| `unavailable` | `DateMatchers` | — | Days that are taken, as on Calendar. No range goes over them. |
| `allowUnavailable` | `boolean` | `false` | Lets a range go over such days; its ends still cannot be on one. |
| `nights` | `boolean \| (nights: number) => string` | `false` | Counts the nights under the calendar: `4 nights`, or what your function says. |
| `months` | `number` | `2` | How many months stand side by side from 640 px on. |
| `name` | `string` | — | The form gets both days under this name. By default the name of the Field around it. |
| `startName / endName` | `string` | — | A name for each of the two instead. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the calendar is open. |
| `startLabel / endLabel` | `string` | `'First day' / 'Last day'` | The accessible names of the two dates. |
| `chooseLabel` | `string` | `'Choose the dates'` | The name of the calendar, the title of the sheet on a phone and, with the range after it, the name of the button. |
| `clearLabel` | `string` | `'Clear'` | The button that takes the range away. The calendar stays open for the next. |
| `className` | `string` | — | Its width (`w-full`; 20rem by default) and its place. |
| `…` | `as Date Picker` | — | `marks`, `weekNumbers`, `weekStartsOn`, `showOutsideDays`, `locale`, `today`, `timeZone`, `surface`, `tempo`, `previousLabel`, `nextLabel`, `weekLabel`, and the props of a `div`. |

## Accessibility

- The field is a group, named by its Field's label or by your `aria-label` or `aria-labelledby`, and holds two more, First day and Last day, whose parts are typed and stepped as in Date Picker. The typing goes on from the first date to the last by itself.
- In the calendar Enter begins the range, the arrow keys stretch it over the months, and Enter ends it. Escape drops one that has only begun, and pressed again shuts the calendar.
- The range under the calendar is read out as it changes. A last day that breaks a rule is marked invalid, with `rangeUnderflow` before the first day and `customError` for the rest.
- With reduced motion the band and its ends are where they belong at once. Without WebGL2 the field and the pane are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/date-range-picker
