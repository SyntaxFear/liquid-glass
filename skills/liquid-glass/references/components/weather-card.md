<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassWeatherCard

> The weather of one place on a card: how it is now, the hours that follow side by side, and the days with how cold and how warm they get.

```tsx
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

// Now, the hours that follow, and three days: what your weather service sent, as it sent it. The hours that do
// not fit scroll sideways. Where rain may come, its chance stands under the sky.
export default function Demo() {
  return (
    <GlassWeatherCard
      place="Lisbon"
      temperature={16}
      condition="cloudy"
      high={19}
      low={12}
      hours={[
        { time: 'Now', temperature: 16, condition: 'cloudy' },
        { time: '2026-10-16T15:00', temperature: 17, condition: 'partly-cloudy' },
        { time: '2026-10-16T16:00', temperature: 19, condition: 'clear' },
        { time: '2026-10-16T17:00', temperature: 18, condition: 'cloudy' },
        { time: '2026-10-16T18:00', temperature: 16, condition: 'drizzle', rain: 0.3 },
        { time: '2026-10-16T19:00', temperature: 15, condition: 'rain', rain: 0.6 },
        { time: '2026-10-16T20:00', temperature: 14, condition: 'rain', rain: 0.8, night: true },
        { time: '2026-10-16T21:00', temperature: 13, condition: 'partly-cloudy', night: true },
        { time: '2026-10-16T22:00', temperature: 12, condition: 'clear', night: true },
      ]}
      days={[
        { date: 'Today', condition: 'cloudy', low: 12, high: 19 },
        { date: '2026-10-17', condition: 'rain', low: 11, high: 15, rain: 0.8 },
        { date: '2026-10-18', condition: 'clear', low: 13, high: 23 },
      ]}
    />
  )
}
```

**Use it for**

- The weather beside a trip, an event or a place on a map.
- A widget on a dashboard or a home screen.
- Only how it is now, over a picture of the place.

**Not for**

- How something went over time: use Chart.
- A single figure that is no weather: use Stat.
- A warning of a storm: use Alert or Banner, which say it out loud.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/weather-card.json
```

> The hours scroll by UI SDK's Scroll Area, so Weather Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

<GlassWeatherCard
  place="Lisbon"
  temperature={16}
  condition="cloudy"
  high={19}
  low={12}
  hours={[{ time: '2026-10-16T15:00', temperature: 17, condition: 'rain', rain: 0.4 }]}
  days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }]}
/>
```

It asks no weather service: give it what yours sends. A `time` and a `date` are what the clocks and the calendar of that place say, so no time zone moves them. Words of yours, such as "Now" and "Today", stand as they are.

A `condition` is one of `clear`, `partly-cloudy`, `cloudy`, `fog`, `drizzle`, `rain`, `snow`, `storm` and `wind`. The numbers are written as they come: `unit` says what they are in and changes none.

## Examples

### Over a picture

```tsx
'use client'

import { useState } from 'react'

import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const PLACES = {
  Bergen: { temperature: 6, condition: 'rain', high: 8, low: 4 },
  Nairobi: { temperature: 24, condition: 'partly-cloudy', high: 27, low: 15 },
  Sapporo: { temperature: -3, condition: 'snow', high: -1, low: -8 },
} as const

// Over a picture it lies on a pane of glass, and with only the weather of now it is a small one. Choose another
// place: the number rolls to the one of there.
export default function Demo() {
  const [place, setPlace] = useState<keyof typeof PLACES>('Bergen')
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-[28px] bg-[#7dd3fc] p-4">
        <div aria-hidden className="absolute top-6 right-20 size-28 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -bottom-48 -left-10 size-96 rounded-full bg-[#0f766e]" />
        <div aria-hidden className="absolute -right-16 -bottom-60 size-[28rem] rounded-full bg-[#134e4a]" />
        <GlassWeatherCard variant="glass" place={place} {...PLACES[place]} className="relative w-64" />
      </div>
      <GlassTabs aria-label="Place" size="sm" value={place} onValueChange={setPlace} options={(Object.keys(PLACES) as (keyof typeof PLACES)[]).map((value) => ({ value, label: value }))} />
    </div>
  )
}
```

This example also uses Tabs:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tabs.json
```

Leave out `hours` and `days` and it is a small card with the weather of now. `variant="glass"` lays it on a pane over what is behind it.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `place` | `ReactNode` | — | Where it is. It names the card. |
| `temperature` | `number \| null` | — | How warm it is now; `null` while that is not known. |
| `condition` | `GlassWeather` | — | What the sky does, one of nine words. |
| `night` | `boolean` | — | A moon in place of the sun. |
| `high` | `number \| null` | — | The warmest of the day. |
| `low` | `number \| null` | — | The coldest of the day. |
| `hours` | `{ time, temperature, condition, night?, rain? }[]` | — | The hours that follow. `rain` is a share: 0.4 for 40%. |
| `days` | `{ date, condition, high, low, rain? }[]` | — | The days that follow. |
| `note` | `ReactNode` | — | A line at the foot: when it was looked up, and by whom. |
| `unit` | `'celsius' \| 'fahrenheit'` | `'celsius'` | What your numbers are in, for a screen reader. |
| `hour12` | `boolean` | — | By twelve or by twenty-four. By default as the language has it. |
| `conditionLabels` | `Partial<Record<GlassWeather, string>>` | — | Words of yours for what the sky does. |
| `highLabel` | `string` | `'High'` | What a screen reader says before the warmest. |
| `lowLabel` | `string` | `'Low'` | The same before the coldest. |
| `rainLabel` | `string` | `'Chance of rain'` | The same before how likely rain is. |
| `hoursLabel` | `string` | `'Hour by hour'` | What it calls the hours. |
| `daysLabel` | `string` | `'Day by day'` | What it calls the days. |
| `emptyLabel` | `string` | `'No data'` | What it says where a number is missing. |
| `locale` | `string` | — | The language of the numbers, hours and days. By default the page's. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | On a panel, or a pane of glass over a picture. |
| `className` | `string` | — | On the whole of it: its width, by default that of its place up to 20rem, and never under 11rem. |
| `…` | `div props` | — | Every other native prop goes to the root: `id`, `data-*`… |

## Accessibility

- The card is a group with the name of the place. The hours and the days are lists.
- Every sky and every arrow is also said in words, and the degrees are said with their unit.
- Hours that do not fit can be reached with Tab and scrolled with the arrow keys.
- New weather is not announced by itself.

Source: https://liquidglasskit.vercel.app/docs/weather-card
