<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTimeZonePicker

> A field that takes one time zone. Each stands under its city with its name and how far it is from Greenwich that day, and is found by a city, a country, PST or +5:30.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// It begins at your own time zone. Press the field and type "mumbai", "pst", "+5:30" or a country: a zone is
// found by what people know of it, and the letters at a row's end say how far it is from Greenwich today.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassField name="zone" className="w-72">
        <GlassFieldLabel>Time zone</GlassFieldLabel>
        <GlassTimeZonePicker size="lg" defaultValue="local" placeholder="City, country or +4" clearLabel="Clear time zone" className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- The time zone of an account, a calendar, a team.
- Where the other side of a call is: `date` shows the distance on that day.
- Several zones: `useTimeZoneOptions` gives the same list to Multi Select.

**Not for**

- A time of day: use Time Picker.
- The country of an address: use Country Picker.
- Asking at all, where the visitor's own is right: the browser knows it.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/time-zone-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the arrow keys, the filter, the form, positioning, ARIA) comes from UI SDK's Combobox, so Time Zone Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

<GlassField name="zone">
  <GlassFieldLabel>Time zone</GlassFieldLabel>
  <GlassTimeZonePicker defaultValue="local" onValueChange={save} className="w-full" />
</GlassField>
```

The value is the zone's IANA name, `Asia/Tbilisi`, which `Intl` and every date library take. `defaultValue="local"` begins at the visitor's own, which only the browser knows: a page from a server fills it in as it comes alive, and `onValueChange` is not called for it. The form sends it as any other. Where a city was renamed, the value is the name of today, `Asia/Kolkata`, and the old one is understood.

A zone is found by its city, by the big cities on the same clock (Mumbai, San Francisco), by its country, by its name, by letters such as PST or CET, and by its distance: `+4`, `utc+5:30`. When many are found alike, the best known come first. Countries are found where the browser can say which zones they have.

## Examples

### For the day of a call

```tsx
'use client'

import { useState } from 'react'

import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

/** What the clocks there say at noon in Greenwich. */
const there = (day: string, zone: string) => new Intl.DateTimeFormat('en', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(new Date(`${day}T12:00:00Z`))

// Choose a day in January, then one in July: Berlin goes from GMT+1 to GMT+2 in the list, because `date` is
// the day whose summer time counts.
export default function Demo() {
  const [day, setDay] = useState<string | null>('2027-07-01')
  const [zone, setZone] = useState<string | null>('Europe/Berlin')
  return (
    <div className="mx-auto flex min-h-[28rem] w-full max-w-72 flex-col gap-6">
      <GlassField name="day">
        <GlassFieldLabel>Day of the call</GlassFieldLabel>
        <GlassDatePicker value={day} onValueChange={setDay} className="w-full" />
      </GlassField>
      <GlassField name="zone">
        <GlassFieldLabel>Where they are</GlassFieldLabel>
        <GlassTimeZonePicker date={day ?? undefined} suggested={['Europe/Berlin', 'America/New_York', 'Asia/Tokyo']} value={zone} onValueChange={setZone} className="w-full" />
        <GlassFieldHint>{day && zone ? `Noon in Greenwich is ${there(day, zone)} there` : 'Choose a day and a zone'}</GlassFieldHint>
      </GlassField>
    </div>
  )
}
```

This example also uses Date Picker:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-picker.json
```

In Next.js with Cache Components, put this example in a `<Suspense>`: its Date Picker only knows today when the page is asked for.

Summer time moves a zone by an hour, and not on the same day everywhere. With `date` the list shows how far each is from Greenwich on that day, and not today.

### Several zones

```tsx
'use client'

import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'

// The same zones in a Multi Select: where a team is.
export default function Demo() {
  const [team, setTeam] = useState(['Asia/Tbilisi', 'Europe/London'])
  const zones = useTimeZoneOptions({ chosen: team })
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassField name="team" className="w-80">
        <GlassFieldLabel>Where your team is</GlassFieldLabel>
        <GlassMultiSelect {...zones} value={team} onValueChange={setTeam} empty="No time zone found" className="w-full" />
      </GlassField>
    </div>
  )
}
```

This example also uses Multi Select:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/multi-select.json
```

`useTimeZoneOptions` takes `zones`, `suggested`, `suggestedLabel`, `allLabel`, `date` and `locale`, and `chosen`, the zones that are chosen now, so that the server writes their cities, and one that was stored under an old name is known by it. It returns the `options` and the `filter` that Multi Select and Combobox take.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The IANA name of the zone (controlled). `null`: none. |
| `defaultValue` | `string \| null` | — | The zone at first, when the field keeps it itself; `local` is the visitor's own. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the IANA name of the zone that is chosen, `null` when it is cleared. |
| `date` | `string` | — | The day whose distances from Greenwich are shown, `2026-07-01`. Default today. |
| `zones` | `string[]` | — | Only these, by their IANA names. Default all the browser knows, and `UTC`. |
| `suggested` | `string[]` | — | The ones that stand first, in your order; `local` is the visitor's own, and the default. An empty list: none. |
| `suggestedLabel` | `string` | — | The heading over them. Default `Your time zone`, and `Suggested` where you give `suggested`. |
| `allLabel` | `string` | `'All time zones'` | The heading over the rest, where some are suggested. |
| `locale` | `string` | — | The language of the zones' names. Default the page's (`<html lang>`). The cities are in English. |
| `placeholder` | `string` | `'Time zone'` | Shown while none is chosen. |
| `empty` | `ReactNode` | `'No time zone found'` | Shown when nothing matches. |
| `start` | `ReactNode` | — | The icon before the text. Default a clock. |
| `clearable` | `boolean` | `true` | A clear button that pinches off the field's end while there is text. |
| `clearLabel` | `string` | `'Clear'` | The clear button's accessible name. |
| `announcement` | `(change) => string \| null` | — | What a screen reader hears as the list changes, in your language; UI SDK's own option. Default its English words (`3 results`). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | Dimmed and not interactive; keeps its value and does not open; the form is not sent without a zone. |
| `name / form` | `string` | — | Submits the zone under this name; a GlassField's `name` does it too. `form` is the id of a form elsewhere on the page. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `tempo` | `'default' \| 'quick'` | `'default'` | `quick`: the list opens in 250 ms and shuts in 200, the same motion played faster. Left out: the page's tempo. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is made of, as on Input; the list is always frosted. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the glass: its width (18rem by default) and its corners. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native prop goes to the input: `aria-label`, `autoComplete`, `autoFocus`, `onBlur`… |

## Accessibility

- The WAI-ARIA combobox pattern: an input with `role="combobox"` that opens a `listbox` named as the field is. Name it with a GlassField's label or an `aria-label`.
- ↓ and ↑ open the list and move through it while the caret stays in the field; Enter takes the highlighted zone, Escape shuts the list and puts the last choice back, Tab moves on.
- A row is read with its city, the zone's name and its distance from Greenwich.
- With reduced motion the list is there and gone at once and the droplet does not travel; without WebGL2 it is a plain frosted field and list.

Source: https://liquidglasskit.vercel.app/docs/time-zone-picker
