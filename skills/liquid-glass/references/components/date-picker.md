<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDatePicker

> A date in a form. Type it part by part, in the order of the page's language, or press the button at the field's end and the calendar swells out of the field.

```tsx
'use client'

import { addDays, startOfWeek } from '@ui-sdk/react/date'

import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const presets = [
  { label: 'Tomorrow', value: (today: string) => addDays(today, 1) },
  { label: 'Next Monday', value: (today: string) => addDays(startOfWeek(today, 1), 7) },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a date: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the calendar: it
// swells out of the field, on a neck that stretches and snaps; choose a day and it goes back in.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[36rem] w-full max-w-xl justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-72 max-w-full">
        <GlassField name="due">
          <GlassFieldLabel>Due</GlassFieldLabel>
          <GlassDatePicker presets={presets} size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- Any date in a form: a deadline, an appointment, a birthday that is quicker to type than to look for.
- A date and a time together (`withTime`).
- A date most people choose from the same few (`presets`: Tomorrow, Next Monday).

**Not for**

- A near day and time on a phone, roughly known: use Date Reel.
- From one day to another: use Date Range Picker.
- A month that is always in view: use Calendar.
- A whole month: use Month Picker.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the parts that are typed and stepped, pasting, the checks, the value the form gets, the popup and its focus, and the ARIA) comes from UI SDK's Date Input and Date Picker, so Date Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { addDays } from '@ui-sdk/react/date'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

<GlassField name="due">
  <GlassFieldLabel>Due</GlassFieldLabel>
  <GlassDatePicker required presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} />
  <GlassFieldError match="valueMissing">Choose a date.</GlassFieldError>
</GlassField>
```

In Next.js with Cache Components, put it in a `<Suspense>`: today is only known when the page is asked for.

The value is a plain string, `"2026-10-16"`, or `"2026-10-16T09:00"` with `withTime`: the day and the time as the visitor reads them, with no time zone. The form gets it under `name`. While a date is only half typed the value is `null`. Without a Field around it, give it an `aria-label`.

## Examples

### With a time, and what is wrong

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

// With `withTime` a time is typed after the date, and on a row under the calendar, which stays open for it.
// Press Book with nothing in it, or with a date in September: the field shakes and says what is wrong. A
// Sunday cannot be chosen, and one that is typed is refused.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[36rem] w-80 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Visit to the studio</GlassFieldLabel>
        <GlassDatePicker required withTime defaultTime="10:30" today="2026-10-12" min="2026-10-12T09:00" max="2026-12-18T18:00" unavailable={{ weekday: [0] }} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>Monday to Saturday, until December 18.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a day and a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the date and the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open on October 12.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">We close on December 18.</GlassFieldError>
        <GlassFieldError match="customError">We are shut on Sundays.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {booked ? 'Booked' : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

A date that fails its check shakes the field, as in Input, and a `GlassFieldError` says why: `valueMissing`, `badInput` (half typed), `rangeUnderflow` and `rangeOverflow` (before `min`, after `max`), and `customError` for a day in `unavailable`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The date, `"2026-10-16"`, or `"2026-10-16T09:00"` with `withTime`. `null` is none. |
| `defaultValue` | `string \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with a whole date, or `null` when there is none. |
| `withTime` | `boolean` | `false` | Also a time, after the date and on a row under the calendar, which then stays open. |
| `defaultTime` | `string` | `'09:00'` | The time a day chosen in the calendar has until another is typed. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. By default the language's. |
| `presets` | `{ label, value }[]` | — | Buttons over the calendar that choose at once. `value` is a day, or a function that is given today and returns one. |
| `min / max` | `string` | — | The earliest and the latest date, with a time or without. A day chosen in the calendar gets a time within them. |
| `unavailable` | `DateMatchers` | — | Days that cannot be chosen, as on Calendar. One that is typed is refused. |
| `name` | `string` | — | The form gets the value under this name. By default the name of the Field around it. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the calendar is open. |
| `marks / weekNumbers / weekStartsOn / showOutsideDays` | `as Calendar` | — | Calendar's, for the months inside. |
| `locale` | `string` | — | The language of the names and the order of the parts. By default the page's. |
| `today / timeZone` | `string` | — | Today, or the time zone that says which day it is. By default the visitor's own. |
| `chooseLabel` | `string` | `'Choose a date'` | The accessible name of the calendar and, with the chosen date after it, of its button. |
| `todayLabel / clearLabel / timeLabel` | `string` | `'Today' / 'Clear' / 'Time'` | The words under the calendar. `previousLabel`, `nextLabel` and `weekLabel` are Calendar's. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tempo` | `'default' \| 'quick'` | — | `quick` opens in 250 ms and shuts in 200. By default the page's (`setGlassTempo`). |
| `className` | `string` | — | Its width (`w-full`; 18rem by default) and its place. |
| `…` | `div props` | — | Every other native prop goes to the element around the field: `id`, `title`, `onBlur`, `data-*`… |

## Accessibility

- The field is a group, named by its Field's label or by your `aria-label` or `aria-labelledby`, and each part a spin button named by its unit: digits fill it and go on to the next, the up and down arrows step it, left and right move along. Backspace empties it. A year may be two digits: 27 is 2027.
- Alt and the down arrow open the calendar with the focus on the chosen day, or on today; Escape shuts it, and the focus goes back to where it was: the part it was opened from, or the button.
- A whole written date can be pasted, in the page's language too ("16 October 2026").
- With reduced motion, or opened with a key, the calendar is there at once. Without WebGL2 the field and the pane are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/date-picker
