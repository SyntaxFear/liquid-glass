<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassBookingSlots

> An appointment out of the free ones. In the month only the days with free times can be pressed, and the times of the day stand beside it. What is chosen stays while you look at other days.

```tsx
'use client'

import { addDays, weekday } from '@ui-sdk/react/date'
import { useMemo, useState } from 'react'

import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { useToday } from '@/components/liquid-glass/glass-dates'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const TIMES = ['09:00', '09:30', '10:00', '10:30', '11:30', '13:00', '13:30', '14:00', '15:30', '16:00', '17:30', '18:00']
/** Free times for five weeks from tomorrow: none at the weekend, and not the same ones every day. */
const freeFrom = (today: string) =>
  Array.from({ length: 35 }, (_, i) => addDays(today, i + 1))
    .filter((day) => weekday(day) % 6 !== 0)
    .flatMap((day, i) => TIMES.filter((_, t) => (i * 5 + t * 3) % 4 !== 0).map((time) => `${day}T${time}`))

// Press a day that is not struck through: its times come beside it. Press one of them and it is chosen; turn to
// another day and a blue dot stays under the first. With the keys, the arrows go through the days, and
// after Tab through the times.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const today = useToday()
  const slots = useMemo(() => (today ? freeFrom(today) : []), [today])
  const [slot, setSlot] = useState<string | null>(null)
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassBookingSlots aria-label="Visit" loading={!today} slots={slots} value={slot} onValueChange={setSlot} />
    </div>
  )
}
```

**Use it for**

- One time out of the free ones: a visit, a table, a class, a call.
- Times that need a word: how many places are left, how long it takes.

**Not for**

- Any day and any time: use Date Picker with `withTime`, or Time Picker.
- A week of appointments to look at or to move: use Event Calendar.
- A few times of one day: use Choice Card or Toggle Group.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/booking-slots.json
```

> The behaviour of the month (the keys, the focus that moves from day to day, and the ARIA) comes from UI SDK's Calendar, so Booking Slots needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'

<GlassBookingSlots
  aria-label="Visit"
  slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }]}
  value={slot}
  onValueChange={setSlot}
/>
```

A time is a plain string, `"2026-10-16T09:00"`: the day and the clock where the appointment is, with no time zone. Say under the times whose clock it is (`children`), if people book from elsewhere.

To fetch the times month by month, use `onMonthChange` and `loading`, and add the new ones to `slots`. The month stays where it was turned to while they come. A time that is no longer in the list is no longer chosen, and a form does not get it.

## Examples

### In a form, with words of their own

```tsx
'use client'

import { useState } from 'react'

import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const CLASSES = [
  { value: '2026-10-19T07:00', label: '7:00 · 6 places left' },
  { value: '2026-10-19T12:15', label: '12:15 · full', disabled: true },
  { value: '2026-10-19T18:30', label: '18:30 · 2 places left' },
  { value: '2026-10-21T07:00', label: '7:00 · 9 places left' },
  { value: '2026-10-21T18:30', label: '18:30 · 1 place left' },
  { value: '2026-10-23T12:15', label: '12:15 · 4 places left' },
]

// Classes, where the time alone says too little: each has words of its own, and a full one is struck
// through. Press Book with none chosen: the form asks for one.
export default function Demo() {
  const [booked, setBooked] = useState(false)
  return (
    <form
      className="flex w-[36rem] max-w-full flex-col gap-4"
      onChange={() => setBooked(false)}
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(true)
      }}
    >
      <GlassField name="class">
        <GlassFieldLabel>Yoga for beginners</GlassFieldLabel>
        <GlassBookingSlots required today="2026-10-16" slots={CLASSES} className="w-full">
          Times are in Lisbon. A class takes an hour.
        </GlassBookingSlots>
        <GlassFieldError match="valueMissing">Choose a class.</GlassFieldError>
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

This example also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

A `label` stands on the button in place of the time. With `required` the form asks for one before it is sent.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `slots` | `(string \| { value, label?, disabled? })[]` | — | The times, in any order. One that is taken can stand there `disabled`. |
| `value` | `string \| null` | — | The time that is chosen, `"2026-10-16T09:00"`. `null` is none. |
| `defaultValue` | `string \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: string) => void` | — | Called with the time that was pressed. |
| `loading` | `boolean` | `false` | The times of the month that is shown are on their way: until it has some, places stand there for them, and its days are dim and not yet said to be taken. |
| `onMonthChange` | `(month: string) => void` | — | Called with the month that is turned to, `"2026-11"`. Without it the months end where the times do. |
| `min / max` | `string` | — | The first and the last day that can be turned to; a time outside them is not offered. By default those of the first and the last time. |
| `children` | `ReactNode` | — | What stands under the times: whose clock it is, the price. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain` leaves the glass out, for a panel, a sheet or a dialog of your own. |
| `name` | `string` | — | The form gets the value under this name. By default the name of the Field around it. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. |
| `hourCycle` | `12 \| 24` | — | A 12 or 24 hour clock. By default the language's. |
| `weekStartsOn` | `0 … 6` | — | The day a week begins on, 0 for Sunday. By default the language's. |
| `locale` | `string` | — | The language of the names and of the clock. By default the page's. |
| `today` | `string` | — | Today, which has a dot. By default by the visitor's own clock. |
| `empty` | `ReactNode` | `'No free times'` | What stands there when there is no time at all. |
| `morningLabel / afternoonLabel / eveningLabel` | `string` | `'Morning' / 'Afternoon' / 'Evening'` | The words over the times: before noon, from noon, and from 5. |
| `dayLabel / chosenLabel` | `string` | `'Day' / 'Chosen'` | The accessible name of the month, and what the blue dot stands for. |
| `previousLabel / nextLabel` | `string` | `'Previous' / 'Next'` | The accessible names of the arrows. |
| `className` | `string` | — | Its width (`w-full`), its corners and its room (`p-*`). By default as wide as the month and two columns of times. |
| `…` | `div props` | — | Every other native prop goes to the pane: `id`, `title`, `onBlur`, `data-*`… |

## Accessibility

- The month is Calendar's: the arrow keys go from day to day, and a day without a time says that it cannot be chosen.
- The times are a listbox named by their day, with one tab stop. The arrow keys, Home and End move along it and choose nothing; Enter or Space chooses.
- A time that is taken is stepped over. If the one with the focus goes from the list, another has it.
- While another day is looked at, the chosen one has a blue dot, which is read out too.
- With reduced motion nothing travels. Without WebGL2 it is a plain frosted pane.

Source: https://liquidglasskit.vercel.app/docs/booking-slots
