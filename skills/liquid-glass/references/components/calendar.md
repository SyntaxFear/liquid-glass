<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCalendar

> A month of days on a pane of glass. Choose one, several, or a range from one day to another: what is chosen lies under a blue disc that travels to the next day, and a range is a band that stretches between two of them.

```tsx
'use client'

import { addDays } from '@ui-sdk/react/date'
import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { useToday } from '@/components/liquid-glass/glass-dates'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press a day: the disc travels to it and settles. Go on a month and it slides by the way time goes;
// press the title for the months, and again for the years. Today has a dot. The day it starts on is
// three days from now, which only the browser knows (`useToday`).
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const today = useToday()
  const [day, setDay] = useState<string | null>(null)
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
      <GlassCalendar aria-label="Delivery day" value={day ?? (today && addDays(today, 3))} onValueChange={setDay} />
    </div>
  )
}
```

**Use it for**

- Choosing a day by where it falls: which week, which weekday, how close to another.
- Several days, or a range over one or more months, always in view (`mode`, `months`).
- Showing what is on which day, with dots under the days (`marks`).

**Not for**

- A date in a form: use Date Picker, or Date Range Picker for two. They open this calendar and can be typed in.
- A near day and a time, roughly known: use Date Reel.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/calendar.json
```

> The behaviour (what a press and a key do, the focus that moves from day to day and month to month, ranges and their rules, the days that cannot be chosen and the ARIA) comes from UI SDK's Calendar, so Calendar needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

const [day, setDay] = useState<string | null>('2026-10-16')

<GlassCalendar value={day} onValueChange={setDay} aria-label="Delivery day" />
```

A day is a plain string, `"2026-10-16"`, and never a `Date`: nothing in it can move by a day between a server and a browser, or on the night the clocks change. `addDays`, `addMonths`, `daysBetween`, `formatDate` and the rest of `@ui-sdk/react/date` take and give such strings, and `glass-dates.ts` adds the day it is (`useToday`) and the number of a week.

Press the title for the months of the year, and again for the years. It always shows six weeks, so it keeps its size from month to month. The names, the order of the week and its first day are those of the page's language.

## Examples

### A range over two months

```tsx
'use client'

import { useState } from 'react'

import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

// Press the first day, then the last: a band stretches from the one to the pointer, over the end of a
// week and of a month, and its two ends are discs. Two nights at least (`minDays={3}` counts both ends),
// and never over a night that is taken. On a phone the months stand one under the other.
export default function Demo() {
  const [stay, setStay] = useState<[string, string] | null>(['2027-05-27', '2027-06-02'])
  return <GlassCalendar mode="range" months={2} aria-label="Your stay" value={stay} onValueChange={setStay} minDays={3} unavailable={[{ from: '2027-05-11', to: '2027-05-14' }, '2027-06-19']} />
}
```

The band is the whole range as it would be, on every move of the pointer or the arrow keys; it goes back to the first day where `minDays`, `maxDays` or a day that is taken does not allow it. Escape drops a range that has only begun, and a press on a day it cannot reach begins another.

### Several days, marks and week numbers

```tsx
import { GlassCalendar, type GlassCalendarMark } from '@/components/liquid-glass/glass-calendar'

const marks: GlassCalendarMark[] = [
  { date: '2026-10-05', label: 'Rent' },
  { date: '2026-10-14', tone: 'blue', label: 'Dentist, 10:30' },
  { date: '2026-10-22', tone: 'green', label: 'Mei lands' },
  { date: '2026-10-22', tone: 'red', label: 'Tax return is due' },
]

// Any number of days (`mode="multiple"`): press one to choose it, and again to let it go. The dots are what
// is on a day (`marks`), and a screen reader hears their words after the date. The numbers before the weeks
// are their ISO numbers, and the days of the weekend cannot be chosen.
export default function Demo() {
  return <GlassCalendar mode="multiple" aria-label="Days at the office" defaultValue={['2026-10-13', '2026-10-15', '2026-10-20']} today="2026-10-12" marks={marks} weekNumbers weekStartsOn={1} unavailable={{ weekday: [0, 6] }} />
}
```

Inside a popover, a sheet or a panel of yours, `variant="plain"` leaves the glass out: glass never lies on glass. `GlassCalendarMonths` is the same calendar without a root, for a picker of your own on UI SDK's Calendar or Date Picker.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `'single' \| 'multiple' \| 'range'` | `'single'` | How many days are chosen: one, any number, or from one to another. |
| `value` | `string \| string[] \| [string, string] \| null` | — | What is chosen, by `mode`: a day, a list of days, or the first and the last. |
| `defaultValue` | `as value` | — | What it starts with, when it keeps its own value. |
| `onValueChange` | `(value, details) => void` | — | Called with the new value; a range changes once both its ends are chosen. `details.cancel()` keeps the old one. |
| `months` | `number` | `1` | How many months stand side by side. On a phone they stand one under the other. |
| `month / defaultMonth / onMonthChange` | `string` | — | The first month shown, `"2026-10"`. By default the chosen day's, else today's. |
| `min / max` | `string` | — | The first and the last day that can be chosen. The months stop there. |
| `unavailable` | `DateMatchers` | — | Days that cannot be chosen: a day, `{ from, to }`, `{ weekday: [0, 6] }`, a function of the day, or a list of these. |
| `minDays / maxDays` | `number` | — | How long a range may be, both ends counted. |
| `marks` | `{ date, tone?, label? }[]` | — | Dots under days, three to a day at most, orange without a `tone`. `label` is read out after the date. |
| `weekNumbers` | `boolean` | `false` | The ISO number of each week, before it. |
| `locale` | `string` | — | The language of the names and the order of the week. By default the page's. Where its short day names are whole words (Arabic, Persian, Thai), the days stand as letters. |
| `weekStartsOn` | `number` | — | The first day of the week, 0 for Sunday. By default the language's. |
| `showOutsideDays` | `boolean` | `true` | The days of the months before and after, at the edges. |
| `today / timeZone` | `string` | — | The day with the dot, or the time zone that says which it is. By default the visitor's own. |
| `disabled / readOnly` | `boolean` | `false` | Nothing can be chosen; read-only, the days can still be walked with the keys. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | On a pane of glass, or with nothing under it, for a surface of your own. |
| `previousLabel` | `string` | `'Previous'` | The accessible name of the arrow that goes back, by a month, a year or twelve years. |
| `nextLabel` | `string` | `'Next'` | The accessible name of the arrow that goes on. |
| `weekLabel` | `(week: number) => string` | `Week 42` | The accessible name of a week's number. |
| `controller` | `CalendarController` | — | From `createCalendarController()`: sets the value, turns the months and moves the focus from anywhere. |
| `className` | `string` | — | On the pane: its place, and its corners if you bring a `rounded-*`. |
| `…` | `UI SDK Calendar` | — | `allowUnavailable`, `deselectable`, `pageBy`, `weekdayFormat`, `onFocusedChange`, `onAnchorChange`, and the props of a `div`. |
| `header` | `boolean` | `true` | The title and the arrows over the days. Without them something of yours turns the months. |

## Accessibility

- Each month is a grid with one stop of the Tab key. The arrow keys move by a day or a week, Home and End to the ends of the week, Page Up and Page Down by a month and with Shift by a year; Enter or Space chooses.
- The months and the years behind the title are grids too, with the same keys. Escape goes back to the days.
- A day is read with its weekday, month and year, then what its marks say; a day that cannot be chosen is said to be so and can still be reached.
- With reduced motion the disc jumps and the months only fade. Without WebGL2 it is a plain frosted panel.

Source: https://liquidglasskit.vercel.app/docs/calendar
