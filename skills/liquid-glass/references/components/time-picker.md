<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTimePicker

> A time in a form. Type it part by part, or press the clock at the field's end and a list of times swells out of the field, open at the one you have or the next to come.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Type a time: a part that is full goes on to the next, and ↑ and ↓ step it. Or press the clock: the
// list swells out of the field, open at the next half hour that is still to come.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[29rem] w-full max-w-xl justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-52 max-w-full">
        <GlassField name="pickup">
          <GlassFieldLabel>Pick-up</GlassFieldLabel>
          <GlassTimePicker size="lg" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- A time from the hours you offer: a pick-up, a visit, a meeting on the half hour.
- Any time, to the minute or the second (`variant="columns"`, `withSeconds`).

**Not for**

- A time that belongs to a day: use Date Picker with `withTime`.
- A near time on a phone, roughly known: use Date Reel with `mode="time"`.
- How long something takes: use Duration Picker.
- A time zone: use Time Zone Picker.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/time-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the parts that are typed and stepped, pasting, the checks, the value the form gets, the list and its focus, and the ARIA) comes from UI SDK's Time Input, Popover and Listbox, so Time Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

<GlassField name="pickup">
  <GlassFieldLabel>Pick-up</GlassFieldLabel>
  <GlassTimePicker required min="09:00" max="18:00" step={15} />
  <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
</GlassField>
```

The value is a plain string on a 24 hour clock, `"14:30"`, or `"14:30:15"` with `withSeconds`, whichever clock the field shows. That one is the language's: 12 or 24 hours, and its own words for AM and PM. The list has a time every `step` minutes, but any time can be typed, on a 12 hour clock as on a 24 hour one too: 1430 is 02:30 PM. While a time is only half typed the value is `null`. Without a Field around it, give it an `aria-label`.

## Examples

### Columns

```tsx
'use client'

import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'Now', value: (now: string) => now },
  { label: 'Noon', value: '12:00' },
]

// `variant="columns"` is for any time, part by part. Press a clock and use the keys: ↑ and ↓ choose as they
// go, ← and → change column, Enter is done. The second field keeps a 24 hour clock, with its seconds.
export default function Demo() {
  return (
    <div className="h-[27rem] w-full max-w-lg">
      <GlassFieldRow>
        <GlassField name="wake">
          <GlassFieldLabel>Wake me at</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={12} defaultValue="06:45" presets={presets} className="w-full" />
        </GlassField>
        <GlassField name="split">
          <GlassFieldLabel>First runner passes</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={24} withSeconds defaultValue="14:07:30" className="w-full" />
          <GlassFieldHint>To five seconds; type any other.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
    </div>
  )
}
```

With `variant="columns"` the hours, the minutes and the two halves of the day stand side by side, and each press or arrow key is in the field at once. The columns come to rest on whole rows, open with what is chosen in sight, and stay open until a press outside, Enter or Escape. `presets` stand over them, or over the list, and choose and shut in one press.

### Opening hours

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'First', value: '10:00' },
  { label: 'Lunch', value: '12:30' },
  { label: 'Last', value: '17:45' },
]

// Opening hours: the list has every quarter of an hour from `min` to `max`, and a time that is typed outside
// them is refused. Press Book with nothing in it, or after typing 8:00 in the morning.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[30rem] w-72 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Haircut with Amara</GlassFieldLabel>
        <GlassTimePicker required min="10:00" max="17:45" step={15} presets={presets} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>From ten to a quarter to six.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open at ten.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">The last visit is at a quarter to six.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {booked ? `Booked for ${booked}` : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
```

The list goes from `min` to `max`, and in columns what lies outside them is off. A time that is typed and fails its check shakes the field, as in Input, and a `GlassFieldError` says why: `valueMissing`, `badInput` (half typed), `rangeUnderflow` and `rangeOverflow`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The time, `"14:30"`, or `"14:30:15"` with `withSeconds`. `null` is none. |
| `defaultValue` | `string \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with a whole time, or `null` when there is none. |
| `variant` | `'list' \| 'columns'` | `'list'` | What opens: a list of times, or columns of hours and minutes. |
| `step` | `number` | `30, 5 in columns` | The minutes from one row to the next, counted from `min` in a list. |
| `min / max` | `string` | — | The earliest and the latest time, on the same day. |
| `withSeconds` | `boolean` | `false` | Also seconds: typed, and in a column of their own, five apart. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. By default the language's. |
| `presets` | `{ label, value }[]` | — | Buttons over the list that choose at once. `value` is a time, or a function that is given the time it is and returns one. |
| `name` | `string` | — | The form gets the value under this name. By default the name of the Field around it. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the list is open. |
| `locale` | `string` | — | The language whose clock it shows. By default the page's. |
| `chooseLabel` | `string` | `'Choose a time'` | The accessible name of what opens and, with the chosen time after it, of its button. |
| `clearLabel` | `ReactNode` | `'Clear'` | The button under the list that takes the time away. There is none where a time is `required`. |
| `hourLabel / minuteLabel / secondLabel / periodLabel` | `string` | `'Hour' / 'Minute' / 'Second' / 'AM/PM'` | The accessible names of the columns. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tempo` | `'default' \| 'quick'` | — | `quick` opens in 250 ms and shuts in 200. By default the page's (`setGlassTempo`). |
| `className` | `string` | — | Its width (`w-full`; by default 11rem, 13rem at `lg` or with seconds) and its place. |
| `…` | `div props` | — | Every other native prop goes to the element around the field: `id`, `title`, `onBlur`, `data-*`… |

## Accessibility

- The field is a group, named by its Field's label or by your `aria-label` or `aria-labelledby`, and each part a spin button named by its unit: digits fill it and go on to the next, the up and down arrows step it, left and right move along. Backspace empties it.
- Alt and the down arrow open the list with the focus on the chosen time, or the next to come. There the arrows, Home, End and typing move, Enter chooses, and Escape shuts it with nothing changed; the focus goes back to where it was, the part or the button.
- Each column is a listbox of its own: up and down choose as they go, a typed number too (9 is 09), left and right change column, Enter is done.
- With reduced motion the list is there at once. Without WebGL2 the field and the list are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/time-picker
