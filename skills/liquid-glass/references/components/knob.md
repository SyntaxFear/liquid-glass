<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassKnob

> A value that is turned rather than slid: a disc of clear glass in a ring that fills as it goes round. Held, the disc swells over the ring; at its ends it gives a little and comes back.

```tsx
'use client'

import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Hold the disc and drag up or down: it swells over its ring, whose colour runs along inside its rim, and
// turns. Go past an end and it gives a little, then comes back. Shift makes it ten times finer, and a
// double press puts back 40.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the knob: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [volume, setVolume] = useState(40)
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
      <GlassKnob size="lg" aria-label="Volume" value={volume} defaultValue={40} onValueChange={setVolume} />
    </div>
  )
}
```

**Use it for**

- Many values side by side, where sliders would fill the screen: a mixer, the settings of an effect.
- Something that is turned in life too: a volume, an oven, a thermostat.
- A few fixed places round a dial (`marks`).

**Not for**

- A single value with room for a track: use Slider, which shows where it can go and is easier to aim.
- An exact number that people know: use Number Input.
- How far something has come: use Progress.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/knob.json
```

> Knob is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. The behaviour (the keys, the label, screen-reader gestures, the input a form reads and its reset) comes from UI SDK's Slider, so Knob needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const [gain, setGain] = useState(40)

<GlassKnob label="Gain" value={gain} defaultValue={40} onValueChange={setGain} />
```

Drag up for more and down for less: 200 px are all of the way, and with Shift ten times as many. A double press goes back to `defaultValue`, a mouse press on the ring goes there, and the wheel turns it while it has the focus. With `gesture="around"` the hand goes round the middle, as on a dial.

## Examples

### Marks, turned round

```tsx
'use client'

import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const speeds = ['Off', 'Low', 'Mid', 'High']

// Turn these round, as in life (`gesture="around"`). The oven clicks into the three heats it is used at,
// with a small nudge, and stops at any other in between; the fan has four places and no more, and
// `format` writes their names.
export default function Demo() {
  const [heat, setHeat] = useState(180)
  const [fan, setFan] = useState(1)
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8">
      <GlassKnob size="lg" label="Oven" gesture="around" min={50} max={250} step={5} marks={[100, 180, 220]} format={(value) => `${value}°`} color="#ff8d28" value={heat} onValueChange={setHeat} />
      <GlassKnob size="lg" label="Fan" gesture="around" min={0} max={3} marks={[0, 1, 2, 3]} format={(value) => speeds[value]} value={fan} onValueChange={setFan} />
    </div>
  )
}
```

Near one of its `marks` the disc goes there and gives a small nudge, and it takes a little more to leave. `format` writes the value, in the middle and for a screen reader: `Intl.NumberFormat` options, or a function. The small disc has room for about four letters.

### Side by side

```tsx
'use client'

import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const start = { gain: 62, bass: 45, mid: 50, treble: 55, echo: 20 }
const knobs = [
  { key: 'gain', label: 'Gain' },
  { key: 'bass', label: 'Bass' },
  { key: 'mid', label: 'Mid' },
  { key: 'treble', label: 'Treble' },
  { key: 'echo', label: 'Echo' },
] as const

// Many values side by side, where sliders would fill the screen. Press one and turn the wheel, or use the
// arrow keys and Tab. `onValueCommit` runs once a knob is let go: here it writes the last change down.
export default function Demo() {
  const [last, setLast] = useState('Nothing changed yet')
  return (
    <GlassPanel className="flex w-full max-w-lg flex-col gap-5 p-6">
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-5">
        {knobs.map(({ key, label }) => (
          <GlassKnob key={key} size="sm" label={label} defaultValue={start[key]} onValueCommit={(value) => setLast(`${label} at ${value}`)} />
        ))}
      </div>
      <p aria-live="polite" className="text-center text-[13px] leading-5 opacity-70">
        {last}
      </p>
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`onValueChange` runs all the while it turns, `onValueCommit` once it is let go, a key comes up or the wheel rests: save there.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | The value (controlled). |
| `defaultValue` | `number` | `min` | The value at first, when the knob keeps it itself; what a double press and a form's reset go back to. Beside a `value` of yours it is for the double press. |
| `onValueChange` | `(value: number) => void` | — | Called with the new value, all the while it turns. |
| `onValueCommit` | `(value: number) => void` | — | Called once with the value it is left at. |
| `min / max / step` | `number` | `0 / 100 / 1` | The range and its step. |
| `marks` | `number[]` | — | Values it clicks into, each a dot on the ring. Each has to be one of its steps. |
| `gesture` | `'vertical' \| 'around'` | `'vertical'` | Drag up and down, or round the middle. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | A disc of 56, 80 or 112 px; with its ring 68, 96 or 132. |
| `format` | `NumberFormatOptions \| (value) => string` | — | How the value is written. |
| `locale` | `string` | — | The language of the figure. By default the page's. |
| `showValue` | `boolean` | `true` | The value in the middle, on drums that roll to it (GlassCounter). |
| `label` | `ReactNode` | — | Its name, under it. Without one, name it with an `aria-label` or a GlassField. |
| `color` | `string` | `'#3291FF'` | The filled part of the ring: a hex, `rgb()` or named colour, not a CSS variable. |
| `disabled / readOnly` | `boolean` | `false` | It cannot be turned; `disabled` dims it too. A disabled Field or fieldset does the same. |
| `name / form` | `string` | — | Sends the value with the form under this name; a GlassField's `name` does it too. |
| `className` | `string` | — | On the whole of it: its place. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `title`, `onBlur`, `data-*`… |

## Accessibility

- A native range input does the work, so nothing needs a drag: the arrow keys go a step, Page Up and Down and Shift with an arrow a tenth of the way, Home and End to the ends; → is more in right-to-left text too, as the ring fills the same way. Screen readers say the value as `format` writes it.
- The wheel turns it only while it has the focus and the pointer is on it; otherwise the page scrolls.
- On a touch screen the page does not scroll under a finger that turns it: leave room beside the knobs.
- With reduced motion it follows at once, and neither gives at its ends nor nudges. Without WebGL2 it is a plain white disc in the same ring.

Source: https://liquidglasskit.vercel.app/docs/knob
