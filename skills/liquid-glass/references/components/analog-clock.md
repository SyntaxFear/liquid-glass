<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassAnalogClock

> What time it is, on a face with hands: here or anywhere, now or at a moment of yours.

```tsx
'use client'

import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// What time it is, where you are. The blue hand ticks: it goes a hair too far and comes back.
// A width of yours, here `w-52`, makes the whole clock larger, its numbers and hands too.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassAnalogClock seconds aria-label="Local time" className="w-52" />
    </div>
  )
}
```

**Use it for**

- A widget, a desk or a welcome screen that shows the time.
- Two or three places side by side, each with its name.
- Showing a moment of yours (`at`): when a call starts.

**Not for**

- More places than fit in a row: use World Clock.
- Read from afar, or to the second: use Flip Clock.
- Choosing a time: use Time Picker.
- Measuring one: use Stopwatch.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/analog-clock.json
```

> The page's language comes from UI SDK's dates, so Analog Clock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'

<GlassAnalogClock seconds aria-label="Local time" />

// Somewhere else, with its name under it:
<GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" />

// A moment of yours, in a width of yours:
<GlassAnalogClock at="2026-10-16T09:00Z" className="w-52" />
```

The server does not know what time it is where the visitor sits, so a page made there has the face without its hands until it is awake. With `at` and `timeZone` they are there from the start.

## Examples

### Three places at one moment

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const DAY = Date.UTC(2026, 9, 16)
const PLACES = [
  { label: 'London', timeZone: 'Europe/London' },
  { label: 'New York', timeZone: 'America/New_York' },
  { label: 'Tokyo', timeZone: 'Asia/Tokyo' },
]

// Drag the slider: `at` is a moment of yours, and the hands of all three go to it, each the shorter way
// round. On a card of your own a clock is `bare`: the card is the glass.
export default function Demo() {
  const [minutes, setMinutes] = useState(9 * 60)
  return (
    <GlassCard className="flex w-96 max-w-full flex-col gap-6 p-5">
      <div className="grid grid-cols-3 justify-items-center gap-2">
        {PLACES.map((place) => (
          <GlassAnalogClock key={place.label} {...place} at={DAY + (minutes - 60) * 60_000} size="md" variant="bare" />
        ))}
      </div>
      <RangeSlider label="Call" value={minutes} onChange={setMinutes} min={0} max={1435} step={5} format={(value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')} in London`} startIcon="none" endIcon="none" showValue={false} />
    </GlassCard>
  )
}
```

This example also uses Card and Slider:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/slider.json
```

On a card of your own a clock is `bare`: the card is the glass.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `at` | `Date \| number \| string` | — | The moment it shows. By default now, and it goes on. Give a string its zone: `2026-10-16T09:00Z`. |
| `timeZone` | `string` | — | Where the clock hangs: an IANA name, `Asia/Tokyo`. By default the visitor's own time zone. |
| `seconds` | `boolean` | `false` | Whether it has a second hand. |
| `numerals` | `boolean` | — | The hours as numbers, in the language's digits. By default at `lg` only. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | 68, 96 or 132 px across. A width in `className` wins. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | `bare` has nothing under the hands, for a card or a panel of your own. |
| `label` | `ReactNode` | — | Its name, under it: a city, a person. |
| `color` | `string` | — | The second hand, in any CSS colour. By default the kit's blue. |
| `emptyLabel` | `string` | `'No time'` | What a screen reader hears where `at` is no moment or the browser does not know the zone. The face then has a dash. |
| `locale` | `string` | — | The language of the numbers and of the time that is read out. By default the page's. |
| `className` | `string` | — | On the whole: its width, with which all of it grows, and its place. |
| `…` | `div props` | — | Every other native prop goes to the root: `aria-label`, `id`, `data-*`… |

## Accessibility

- The time is there in words, in the page's language. The hands and the marks are passed over.
- It does not speak up when time goes by.
- With reduced motion the hands are simply where they belong. Without WebGL2 the face is a frosted one.

Source: https://liquidglasskit.vercel.app/docs/analog-clock
