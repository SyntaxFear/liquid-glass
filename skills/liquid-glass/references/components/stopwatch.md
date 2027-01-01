<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassStopwatch

> How long something takes, with its laps. Start and Stop are one button, Lap and Reset the other; the fastest and the slowest lap are named.

```tsx
'use client'

import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Start, and Lap as often as you like: the lap that runs stands on top, and from the third on the
// fastest and the slowest are named. Stop, and Lap becomes Reset. Three laps are there from the start.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws its
// own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[28rem] w-full max-w-xl items-start justify-center pt-8">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassStopwatch aria-label="Laps of the park" defaultValue={134370} defaultLaps={[51420, 58310, 12590]} />
    </div>
  )
}
```

**Use it for**

- Something that is timed by hand: a run, an exercise, a round of a game.
- The time that goes into a task (`precision={0}`, `lappable={false}`).

**Not for**

- The time until a day: use Number Ticker with `until`.
- A length of time that somebody chooses: use Duration Picker.
- How far something has come: use Progress Circle.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stopwatch.json
```

> The page's language comes from UI SDK's dates, so Stopwatch needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'

<GlassStopwatch aria-label="Run" onLapsChange={setLaps} />

// Whole seconds, no laps, on a surface of your own:
<GlassStopwatch variant="plain" precision={0} lappable={false} defaultValue={spent} onRunningChange={(running, ms) => running || save(ms)} onReset={() => save(0)} />
```

Every length of time is a number of milliseconds. It goes by the clock, so a tab in the background or a phone that slept has lost nothing. To carry on after a reload, keep what `onRunningChange` tells you and give it back as `defaultValue`; `onReset` says when it is back at nothing.

## Examples

### The time in a task

```tsx
'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassText } from '@/components/liquid-glass/glass-typography'

// On a panel of your own, in whole seconds that roll, and with no laps: the time that went into a task.
// It keeps nothing itself but tells you the time at every Stop.
export default function Demo() {
  const [spent, setSpent] = useState(5025000)
  return (
    <GlassPanel className="flex w-80 max-w-full flex-col gap-4 p-5">
      <div>
        <div className="text-[15px] font-semibold">Draw the invitation</div>
        <GlassText size="sm" tone="quiet">
          {Math.floor(spent / 60000)} minutes so far
        </GlassText>
      </div>
      <GlassStopwatch
        variant="plain"
        size="sm"
        precision={0}
        lappable={false}
        aria-label="Time on this task"
        defaultValue={spent}
        onRunningChange={(running, ms) => running || setSpent(ms)}
        onReset={() => setSpent(0)}
        className="w-full"
      />
    </GlassPanel>
  )
}
```

This example also uses Card and Typography:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/typography.json
```

In whole seconds the digits roll, as in Number Ticker. Without laps there is one button while it runs. In a sheet from below, which grows upwards with each lap, give it its room from the start (`min-h-[27rem]`), so that the button stays under the thumb.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue` | `number` | `0` | The time that has gone by already, in ms. |
| `running / defaultRunning` | `boolean` | `false` | Whether it runs: yours to keep, or only from the start. |
| `onRunningChange` | `(running: boolean, ms: number) => void` | — | Called at Start and at Stop, with the time on it: of its own buttons. Where your code sets `running`, take the time yourself. |
| `laps / defaultLaps` | `number[]` | — | How long each lap took, the first one first: yours to keep, or only from the start. |
| `onLapsChange` | `(laps: number[]) => void` | — | Called with every lap, and with none at Reset. |
| `onReset` | `() => void` | — | Called at Reset. |
| `precision` | `0 \| 1 \| 2` | `2` | How many places it has after the second. With 0 its digits roll. |
| `lappable` | `boolean` | `true` | Whether it takes laps. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A number of 32, 48 or 56 px. With hours on it, it is smaller where it would not fit. |
| `variant` | `'glass' \| 'plain'` | `'glass'` | `plain` leaves the card out, for a panel or a dialog of your own. |
| `disabled` | `boolean` | `false` | Its buttons cannot be pressed. |
| `startLabel / stopLabel / lapLabel / resetLabel` | `string` | `'Start' / 'Stop' / 'Lap' / 'Reset'` | The words on its buttons. |
| `lapName` | `(lap: number) => string` | — | The name of a lap. By default `Lap 3`. |
| `lapsLabel / fastestLabel / slowestLabel` | `string` | `'Laps' / 'Fastest' / 'Slowest'` | The accessible name of the list, and what stands at two of them once there are three. |
| `locale` | `string` | — | The language of the digits and of what is read out. By default the page's. |
| `className` | `string` | — | Its width (18rem by default, 15 or 20 for the other sizes), its room (`p-*`) and its place. |
| `…` | `div props` | — | Every other native prop goes to the card: `aria-label`, `id`, `data-*`… |

## Accessibility

- The number is a timer: a screen reader does not follow it, and may be asked for it. When it stops, and at each lap, the time is said in words.
- Both buttons keep the focus while their words change.
- The fastest and the slowest lap have a word beside their colour.
- With reduced motion only whole seconds go by, and the rest is there once it stops. Without WebGL2 the card is a frosted one.

Source: https://liquidglasskit.vercel.app/docs/stopwatch
