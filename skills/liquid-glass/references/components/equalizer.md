<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassEqualizer

> How loud each part of a sound is: one upright slider for each band, and the curve they make together.

```tsx
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'

// Six bands from 60 Hz to 15 kHz, up to 12 dB louder or softer. Pull a drop, or press where it should go; a double press puts it
// back. With the keyboard ← and → go from band to band, ↑ and ↓ change it.
export default function Demo() {
  return <GlassEqualizer aria-label="Equalizer" defaultValue={[5, 3, -1, -3, 1, 4]} />
}
```

**Use it for**

- Bass, middle and treble in a player or in its settings.
- Several levels that are read together: a small mixer, weights, shares.
- When the shape of all the values says more than each of them.

**Not for**

- One value: use Slider or Knob.
- Two values that belong to one move: use XY Pad.
- Numbers nobody changes: use Bar Chart.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/equalizer.json
```

> Equalizer only sets numbers: it makes no sound and listens to none. It is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. Its inputs come from UI SDK's Slider, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'

<GlassEqualizer
  aria-label="Equalizer"
  onValueChange={(gains) => gains.forEach((gain, i) => (filters[i].gain.value = gain))}
/>
```

The value is a list of numbers, one for each band, in the same order. In the browser each goes to the `gain` of a `BiquadFilterNode` of yours. `onValueChange` runs all the while a drop moves, `onValueCommit` once it is let go.

## Examples

### Presets

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

const PRESETS: Record<string, number[]> = {
  Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Bass boost': [7, 6, 4, 2, 0, 0, 0, 0, 0, 0],
  Voice: [-5, -3, -1, 1, 3, 4, 4, 2, 0, -2],
  Night: [-6, -4, -2, 0, 1, 1, 0, -2, -4, -6],
}
const bands = ['32', '64', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'].map((label) => ({ label, detail: 'Hz' }))

// A preset is a list of numbers. Once a band is moved by hand it is nobody's preset any more.
export default function Demo() {
  const [gains, setGains] = useState(PRESETS['Bass boost']!)
  const preset = Object.keys(PRESETS).find((name) => PRESETS[name]!.join() === gains.join())
  return (
    <GlassCard className="flex w-full max-w-sm flex-col gap-4 p-5">
      <GlassNativeSelect aria-label="Preset" className="w-full" value={preset ?? 'Yours'} onChange={(event) => PRESETS[event.target.value] && setGains(PRESETS[event.target.value]!)}>
        {[...Object.keys(PRESETS), ...(preset ? [] : ['Yours'])].map((name) => (
          <option key={name}>{name}</option>
        ))}
      </GlassNativeSelect>
      <GlassEqualizer aria-label="Equalizer" className="w-full" bands={bands} value={gains} onValueChange={setGains} />
    </GlassCard>
  )
}
```

This example also uses Card and Native Select:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json https://liquidglasskit.vercel.app/r/native-select.json
```

A preset is a list of numbers, so any select can choose one. `bands` gives the names, and `detail` says what a screen reader adds to them.

### A small mixer

```tsx
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'

// Three bands with names of their own, from 0 to 100 percent and without the curve: the levels of a small mixer.
export default function Demo() {
  return (
    <GlassEqualizer
      aria-label="Mixer"
      className="h-56 w-48"
      bands={['Voice', 'Music', 'Room']}
      min={0}
      max={1}
      step={0.05}
      format={{ style: 'percent' }}
      curve={false}
      defaultValue={[0.8, 0.45, 0.2]}
    />
  )
}
```

`min`, `max`, `step` and `format` make it a set of levels. Where 0 is the least the bands are filled from the bottom. `curve={false}` leaves the curve out.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bands` | `(string \| { label, detail })[]` | `six, 60 Hz to 15 kHz` | The bands from left to right: what stands under each. |
| `value` | `number[]` | — | One number for each band, when they are yours to keep. One that is missing is 0. |
| `defaultValue` | `number[]` | `all 0` | The numbers at first, and what a double press and a form's reset go back to. |
| `onValueChange` | `(value: number[]) => void` | — | Called with all of them, all the while a drop moves. |
| `onValueCommit` | `(value: number[]) => void` | — | Called once the drop is let go or a key comes up: for saving. |
| `min, max` | `number` | `-12, 12` | The least and the most a band can have. |
| `step` | `number` | `1` | From one value to the next. |
| `showValue` | `boolean` | `true` | The values over the bands and the names under them. Where there is no room for all, every second or third one stands, and always the value of the band you hold. |
| `curve` | `boolean` | `true` | The curve through the bands. |
| `format` | `Intl.NumberFormatOptions \| (value: number) => string` | — | How a value is written. By default with its sign: `+3`. |
| `unit` | `string` | `'dB', '' with a format` | Said by a screen reader after each value. |
| `color` | `string` | `'#3291FF'` | The bands and the curve: a hex, `rgb()` or named colour, not a CSS variable. |
| `locale` | `string` | — | The language of the figures. By default the page's. |
| `name` | `string` | — | Sends each value with a form under this name, in the order of the bands. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `disabled` | `boolean` | `false` | It cannot be moved, and is dimmed. A disabled Field or fieldset does the same. |
| `readOnly` | `boolean` | `false` | It can be read and focused, and not moved. |
| `className` | `string` | — | On the whole of it: its width (20rem by default), its height and its place. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `ref`, `title`, `data-*`… |

## Accessibility

- Tab stops once. ← and → go from band to band, ↑ and ↓ change it. With Shift, and with Page Up and Page Down, a tenth of the way at once; Home and End to the least and the most.
- For a screen reader it is a group of sliders, each with its band's name: “60 Hz, +5 dB”.
- Escape while a drop is held puts it back, and closes nothing around it.
- Name the whole with an `aria-label` or a GlassField. On a touch screen the page does not scroll under a finger that moves a drop.
- With reduced motion the drop follows at once. Without WebGL2 the drops are plain white discs on the same bands.

Source: https://liquidglasskit.vercel.app/docs/equalizer
