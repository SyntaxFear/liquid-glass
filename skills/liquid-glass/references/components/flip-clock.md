<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassFlipClock

> What time it is, in large digits that fall over: here or anywhere, now or at a moment of yours.

```tsx
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

// What time it is, where you are. Every second the upper half of the last plate falls over its middle and
// brings the new number down. A width of yours, here up to `max-w-md`, makes all of it larger or smaller.
export default function Demo() {
  return <GlassFlipClock seconds aria-label="Local time" className="w-full max-w-md" />
}
```

**Use it for**

- A screen on a wall, a stand or a desk that is read from afar.
- A lock or a welcome screen, over a picture.
- The time to the second (`seconds`).

**Not for**

- The time until something: use Number Ticker with `until`.
- A face with hands: use Analog Clock.
- Several places in a list: use World Clock.
- Measuring a time: use Stopwatch.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/flip-clock.json
```

> The page's language comes from UI SDK's dates, so Flip Clock needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

<GlassFlipClock seconds aria-label="Local time" />

// Somewhere else, in twenty-four hours, with its name under it:
<GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} />

// As wide as its place, and as large as that makes it:
<GlassFlipClock className="w-full" />
```

The server does not know what time it is where the visitor sits, so a page made there has the plates without their numbers until it is awake. With `at` and `timeZone` they are there from the start.

## Examples

### Over a picture

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const PLACES = [
  { value: 'Europe/Lisbon', label: 'Lisbon' },
  { value: 'America/New_York', label: 'New York' },
  { value: 'Asia/Tokyo', label: 'Tokyo' },
]

// Over a picture the plates stand on a card of glass. Choose another place: only what is different there falls.
export default function Demo() {
  const [place, setPlace] = useState('Europe/Lisbon')
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="relative flex h-60 w-full max-w-md items-center justify-center overflow-hidden rounded-[28px] bg-[#1e3a8a] p-4">
        <div aria-hidden className="absolute top-6 left-10 size-14 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -right-10 -bottom-32 size-72 rounded-full bg-[#7e22ce]" />
        <div aria-hidden className="absolute -bottom-40 -left-12 size-72 rounded-full bg-[#0f766e]" />
        <GlassCard className="p-5">
          <GlassFlipClock timeZone={place} hour12={false} label={PLACES.find(({ value }) => value === place)?.label} />
        </GlassCard>
      </div>
      <GlassTabs aria-label="Place" value={place} onValueChange={setPlace} options={PLACES} />
    </div>
  )
}
```

This example also uses Card and Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/tabs.json
```

The plates are clear by half. Over a picture put the clock on a GlassCard, and it takes the light or dark tone of that.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `at` | `Date \| number \| string` | — | The moment it shows. By default now, and it goes on. Give a string its zone: `2026-10-16T09:00Z`. |
| `timeZone` | `string` | — | Where the clock stands: an IANA name, `Asia/Tokyo`. By default the visitor's own time zone. |
| `seconds` | `boolean` | `false` | Whether it has a plate for the seconds. |
| `hour12` | `boolean` | — | Twelve hours twice, or twenty-four. By default as the language has it. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Plates of 56, 80 or 120 px. A width in `className` wins. |
| `label` | `ReactNode` | — | Its name, under it: a city, a person. |
| `emptyLabel` | `string` | `'No time'` | What a screen reader hears where `at` is no moment or the browser does not know the zone. The plates then have a dash. |
| `locale` | `string` | — | The language of the digits and of the half of the day. By default the page's. |
| `className` | `string` | — | On the whole: its width, with which all of it grows, and its place. |
| `…` | `div props` | — | Every other native prop goes to the root: `aria-label`, `id`, `data-*`… |

## Accessibility

- The time is there in words, in the page's language. The plates are passed over.
- It does not speak up when time goes by.
- With reduced motion nothing falls: the new number is simply there.

Source: https://liquidglasskit.vercel.app/docs/flip-clock
