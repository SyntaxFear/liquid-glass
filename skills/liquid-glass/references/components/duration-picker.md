<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassDurationPicker

> How long something takes, turned in on wheels: hours and minutes, or whichever units you name, under one band. With a shortest and a longest time, and one value for a form.

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const presets = [
  { name: 'Eggs', value: 10 * 60000 },
  { name: 'Bread', value: 45 * 60000 },
  { name: 'Roast', value: 150 * 60000 },
]

// Flick a wheel and it glides on and lands on an entry; the minutes go round. The buttons set the whole
// of it, and both wheels turn there.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  const [time, setTime] = useState(45 * 60000)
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
      <div className="flex flex-col items-center gap-5">
        <GlassPanel className="w-72 max-w-full p-5">
          <GlassDurationPicker aria-label="Cook for" step={5} value={time} onValueChange={setTime} className="w-full" />
        </GlassPanel>
        <div className="flex flex-wrap justify-center gap-2">
          {presets.map(({ name, value }) => (
            <GlassButton key={name} size="sm" surface="liquid" onClick={() => setTime(value)}>
              {name}
            </GlassButton>
          ))}
        </div>
      </div>
    </div>
  )
}
```

**Use it for**

- A length of time somebody sets: a timer, a meeting, a rest between two sets.
- A touch screen, where turning is quicker than typing.

**Not for**

- A time of day: use Time Picker, or Date Reel with `mode="time"`.
- From one day to another: use Date Range Picker.
- Three or four usual lengths: use Toggle Group or Choice Card.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/duration-picker.json
```

The code on this page also uses Button and Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json https://liquidglasskit.vercel.app/r/card.json
```

> The Field it stands in and the page's language are UI SDK's, so Duration Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'

const MINUTE = 60_000

<GlassDurationPicker aria-label="Cook for" defaultValue={45 * MINUTE} step={5} onValueChange={setTime} />

// Minutes and seconds, from half a minute to ten:
<GlassDurationPicker aria-label="Rest" units={['minutes', 'seconds']} min={0.5 * MINUTE} max={10 * MINUTE} />
```

A length of time is a number of milliseconds, as in Stopwatch. `onValueChange` runs once a wheel stands on a new entry, not while it turns by, and at once for a key. A value you set turns the wheels to it, and one your code refuses turns them back.

What `min` and `max` leave out is fainter, and no wheel comes to rest on it. If the hours are turned so that the whole would go over an end, the minutes turn back to it. A value of yours between two steps has a row of its own.

## Examples

### In a form, from half an hour to three

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const MINUTE = 60000

// From half an hour to three: what lies outside is fainter, and with three hours the minutes turn back to
// none. It begins with no time, and the form asks for one. The field sends milliseconds.
export default function Demo() {
  const [sent, setSent] = useState(0)
  return (
    <form
      className="w-full max-w-80"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(Number(new FormData(event.currentTarget).get('length')) / MINUTE)
      }}
    >
      <GlassPanel className="flex flex-col gap-4 p-5">
        <GlassField name="length">
          <GlassFieldLabel>Length of the workshop</GlassFieldLabel>
          <GlassDurationPicker min={30 * MINUTE} max={180 * MINUTE} step={15} required className="w-full" />
          <GlassFieldHint>Half an hour to three hours.</GlassFieldHint>
          <GlassFieldError match="valueMissing">Say how long it takes.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" className="w-full">
          {sent ? `Saved: ${sent} minutes` : 'Save'}
        </GlassButton>
      </GlassPanel>
    </form>
  )
}
```

This example also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

Without a value there is no time yet: the wheels are quiet, and with `required` the form asks for one. In a Field, the label names the picker and its name is what is sent.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `number \| null` | `null` | The length of time in ms: yours to keep, or only what it starts with. `null` is none. |
| `onValueChange` | `(value: number) => void` | — | Called when a wheel stands on a new entry, with the whole of it in ms. |
| `units` | `('days' \| 'hours' \| 'minutes' \| 'seconds')[]` | `['hours', 'minutes']` | Which wheels there are, the largest first. |
| `step` | `number` | `1` | How far apart the entries of the last wheel are, in its unit. |
| `min / max` | `number` | — | The shortest and the longest, in ms. By default from nothing to as far as the largest wheel goes: under 31 days, a day, an hour or a minute. |
| `name / form / required` | `string / string / boolean` | — | For a form: it gets the milliseconds under `name`, by default the name of the GlassField around it. |
| `disabled / readOnly` | `boolean` | `false` | It cannot be turned; or it can only be read. |
| `intro` | `boolean` | `true` | Whether the wheels turn in the first time they are seen. |
| `locale` | `string` | — | The language of the numbers and the units. By default the page's. |
| `className` | `string` | — | Its width: as wide as its wheels by default, `w-full` for that of its place. |
| `…` | `div props` | — | Every other native prop goes to the picker: `aria-label`, `id`, `data-*`… |

## Accessibility

- Each wheel is a listbox named after its unit, and an entry is read with it: 30 min.
- Arrow keys, Page Up and Down, Home and End turn a wheel; Left and Right go from one to the next; a number that is typed goes to it.
- With no time yet, Enter or Space takes what stands in the band.
- With reduced motion a wheel is at its entry at once.

Source: https://liquidglasskit.vercel.app/docs/duration-picker
