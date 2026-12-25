<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassWorldClock

> What time it is in several places at once: the hour, the day and how far each is from here. Now, or at a moment of yours.

```tsx
'use client'

import { useState } from 'react'

import { GlassWorldClock, type GlassWorldClockCity } from '@/components/liquid-glass/glass-world-clock'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const CITIES: GlassWorldClockCity[] = [{ timeZone: 'America/New_York' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Tokyo' }]

// What time it is now, there. The digits roll as each minute begins; the menu behind the dots, or a swipe
// on a phone, takes a place off the list.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [cities, setCities] = useState(CITIES)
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
      <GlassWorldClock aria-label="Our offices" cities={cities} onRemove={(gone) => setCities((all) => all.filter((city) => city !== gone))} className="w-96 max-w-full" />
    </div>
  )
}
```

**Use it for**

- A team, offices or friends in several time zones.
- Finding an hour that suits everybody (`at`).

**Not for**

- Choosing a time: use Time Picker.
- The time until something: use Number Ticker with `until`.
- What happens at which hour: use Event Calendar.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/world-clock.json
```

> The page's language comes from UI SDK's dates, so World Clock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

<GlassWorldClock
  aria-label="Our offices"
  cities={[
    { timeZone: 'America/New_York' },
    { timeZone: 'Asia/Kolkata', name: 'Mumbai' },
  ]}
/>

// At a moment of yours, measured from London:
<GlassWorldClock aria-label="The call" at="2026-10-16T09:00Z" home="Europe/London" cities={cities} />
```

A place is an IANA time zone, and is called after its city unless you give it a `name`. The browser knows every zone's summer and winter time, so the weeks in which one place has changed its clocks and another has not are right too. A zone it does not know shows a dash.

With `onRemove` every row has a menu, and on a touch screen a swipe, that takes it off the list: give `cities` back without it.

## Examples

### An hour that suits everybody

```tsx
'use client'

import { useState } from 'react'

import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

const DAY = Date.UTC(2026, 9, 16)
const CITIES = [{ timeZone: 'Europe/London' }, { timeZone: 'America/Los_Angeles' }, { timeZone: 'Australia/Sydney' }]

// When is everyone awake? `at` is a moment of yours: here the slider's, by London's clock (an hour ahead of
// UTC in October), so every place moves with it and says which day it is there.
export default function Demo() {
  const [minutes, setMinutes] = useState(9 * 60)
  return (
    <GlassCard className="flex w-96 max-w-full flex-col gap-4 p-5">
      <RangeSlider label="Call on October 16" value={minutes} onChange={setMinutes} min={0} max={1425} step={15} format={(value) => `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')} in London`} startIcon="none" endIcon="none" showValue={false} />
      <GlassWorldClock variant="bare" aria-label="The call in each place" at={DAY + (minutes - 60) * 60000} home="Europe/London" cities={CITIES} className="-mx-3.5 -mb-2 w-[calc(100%+1.75rem)] p-0" />
    </GlassCard>
  )
}
```

This example also uses Slider:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/slider.json
```

Drag the slider: `at` moves every place at once, and each says which day it is there.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cities` | `{ timeZone: string; name?: string }[]` | — | The places, in the order they stand in. |
| `at` | `Date \| number \| string` | — | The moment they show. By default now, and it goes on. Give a string its zone: `2026-10-16T09:00Z`. |
| `home` | `string` | — | The time zone the others are measured from. By default the visitor's own. |
| `seconds` | `boolean` | `false` | Whether the seconds are shown. |
| `hour12` | `boolean` | — | Twelve hours twice, or twenty-four. By default as the language has it. |
| `onRemove` | `(city) => void` | — | Somebody takes a place off the list. Without it the rows have no menu. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Rows of 48, 56 or 64 px, with a time of 17, 20 or 24 px. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | `bare` has nothing under it, for a card or a panel of your own. |
| `sameLabel / emptyLabel` | `string` | `'same time' / 'No places yet'` | What stands at a place whose clock shows the same, and what stands there without any place. |
| `removeLabel / moreLabel` | `string` | `'Remove' / 'More'` | The words of the menu, and the accessible name of its button. |
| `locale` | `string` | — | The language of the times and the days. By default the page's. |
| `className` | `string` | — | On the list: its width (that of its place by default), its corners. |
| `…` | `ul props` | — | Every other native prop goes to the list: `aria-label`, `id`, `data-*`… |

## Accessibility

- It is a list. Each time is read as one, and the way to a place in whole words: +5 hours, 30 minutes.
- It does not speak up when a minute has gone by.
- The sun and the moon only repeat what the hour says, so a screen reader passes over them.
- With reduced motion the digits do not roll. Without WebGL2 the pane is a frosted one.

Source: https://liquidglasskit.vercel.app/docs/world-clock
