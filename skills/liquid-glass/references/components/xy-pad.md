<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassXYPad

> A field that sets two values in one move: one across, one up. Press anywhere and the drop comes there; held, it turns to clear glass over the two lines.

```tsx
'use client'

import { useState } from 'react'

import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

// Press anywhere and the drop comes there. Held, it turns to clear glass, which bends the lines under it.
// With the keyboard, ← and → change the first value, ↑ and ↓ the second, and with Shift they go a tenth of the
// way at once. A double press puts back where it began.
export default function Demo() {
  const [filter, setFilter] = useState({ x: 62, y: 30 })
  return <GlassXYPad aria-label="Filter" value={filter} defaultValue={{ x: 62, y: 30 }} onValueChange={setFilter} x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} className="w-80" />
}
```

**Use it for**

- Two values that belong together: cutoff and resonance, balance and fade, the place of a light.
- Finding a good pair by feel, with one finger.
- A place on a surface, as two numbers.

**Not for**

- A push that is over when it is let go: use Joystick.
- One value: use Slider or Knob.
- Saturation and lightness: use Color Picker.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/xy-pad.json
```

> XY Pad is drawn by the renderer of Slider, Switch and Checkbox, in plain WebGL2. Its two inputs come from UI SDK's Slider, so it needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

<GlassXYPad
  aria-label="Filter"
  x={{ label: 'Cutoff' }}
  y={{ label: 'Resonance' }}
  onValueChange={({ x, y }) => filter.set(x, y)}
/>
```

`x` and `y` describe the two axes: `label`, `min`, `max`, `step`, `format`, and `name` for a form. Right and up are more. `onValueChange` runs all the while the drop moves, `onValueCommit` once it is let go.

## Examples

### Through zero

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const CENTER = { x: 0, y: 0 }
const side = (minus: string, plus: string) => (value: number) => (value ? `${Math.abs(value)} ${value < 0 ? minus : plus}` : 'Center')

// Where in the car the music plays. Both ranges go through zero, so the lines begin there. `format` says a value in
// words, over the field and to a screen reader. `onValueCommit` runs once the drop is let go: the moment to save.
export default function Demo() {
  const [sound, setSound] = useState({ x: -4, y: 3 })
  const [saved, setSaved] = useState(sound)
  return (
    <div className="flex w-72 max-w-full flex-col items-center gap-4">
      <GlassXYPad
        aria-label="Speakers"
        className="w-full"
        value={sound}
        defaultValue={CENTER}
        onValueChange={setSound}
        onValueCommit={setSaved}
        x={{ label: 'Balance', min: -10, max: 10, format: side('left', 'right') }}
        y={{ label: 'Fade', min: -10, max: 10, format: side('back', 'front') }}
      />
      <GlassButton
        size="sm"
        disabled={!saved.x && !saved.y}
        onClick={() => {
          setSound(CENTER)
          setSaved(CENTER)
        }}
      >
        Center
      </GlassButton>
    </div>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

Where a range goes through zero, its line begins there. `format` says a value in words, over the field and to a screen reader.

### Without figures

```tsx
'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

// The light that falls on a word: the pad moves it, and the blue shadow goes the other way. `showValue={false}` leaves the
// names and figures out where the result says it all; a screen reader still hears them.
export default function Demo() {
  const [light, setLight] = useState({ x: -6, y: 8 })
  return (
    <GlassPanel className="flex w-full max-w-md flex-col items-center gap-5 p-5">
      <p className="py-4 text-5xl font-semibold tracking-tight" style={{ textShadow: `${-light.x}px ${light.y}px 8px rgb(50 145 255 / 0.7)` }}>
        Shadow
      </p>
      <GlassXYPad
        aria-label="Light"
        className="h-40 w-full"
        showValue={false}
        value={light}
        onValueChange={setLight}
        x={{ label: 'Across', min: -20, max: 20 }}
        y={{ label: 'Up', min: -20, max: 20 }}
      />
    </GlassPanel>
  )
}
```

This example also uses Card:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card.json
```

`showValue={false}` leaves the names and figures out. With a height of its own, such as `h-40`, the field takes that height.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `{ x: number; y: number }` | — | The two values, when they are yours to keep. |
| `defaultValue` | `{ x: number; y: number }` | — | The values at first, and what a double press and a form's reset go back to. By default the middle of each; with a `value` of yours only if you give it. |
| `onValueChange` | `(value: { x, y }) => void` | — | Called all the while the drop moves. |
| `onValueCommit` | `(value: { x, y }) => void` | — | Called once the drop is let go or a key comes up: for saving. |
| `x` | `{ label, min, max, step, format, name }` | `'X', 0 to 100 by 1` | What goes across. `format` takes `Intl.NumberFormat` options or a function of the value; `name` sends the value with a form. |
| `y` | `{ label, min, max, step, format, name }` | `'Y', 0 to 100 by 1` | What goes up, the same. |
| `showValue` | `boolean` | `true` | The names and values over the field. |
| `color` | `string` | `'#3291FF'` | The two lines: a hex, `rgb()` or named colour, not a CSS variable. |
| `locale` | `string` | — | The language of the figures. By default the page's. |
| `disabled` | `boolean` | `false` | It cannot be moved, and is dimmed. A disabled Field or fieldset does the same. |
| `readOnly` | `boolean` | `false` | It can be read and focused, and not moved. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `className` | `string` | — | On the whole of it: its width (18rem by default), its height (two thirds of that) and its place. |
| `…` | `div props` | — | Every other native prop goes to the whole of it: `id`, `ref`, `title`, `data-*`… |

## Accessibility

- With the keyboard ← and → change the value across, ↑ and ↓ the one up. With Shift they go a tenth of the way at once, as Page Up and Page Down do upwards, Home and End go to the two ends across.
- For a screen reader it is a group of two sliders, each with its own name. The one that changes has the focus, so that its new value is said. Tab stops once.
- Escape while the drop is held puts both values back, and closes nothing around it.
- Name the whole with an `aria-label` or a GlassField. On a touch screen the page does not scroll under a finger that moves the drop.
- With reduced motion the drop follows at once. Without WebGL2 it is a plain white disc on the same field.

Source: https://liquidglasskit.vercel.app/docs/xy-pad
