<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassGradientPicker

> A gradient put together by hand: its colours on a bar, its angle and its kind, and Color Picker's own pane for the colour that is picked.

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'

// gradient-ok: a gradient is what is chosen here.
const presets = [
  { value: 'linear-gradient(90deg, #ff2d55, #6155f5)', label: 'Evening' },
  { value: 'linear-gradient(135deg, #00c3d0, #0088ff, #6155f5)', label: 'Lagoon' },
  { value: 'linear-gradient(180deg, #ffcc00, #ff8d28, #ff383c)', label: 'Sunrise' },
  { value: 'radial-gradient(circle, #fdf3e1, #ff8d28)', label: 'Lamp' },
  { value: 'linear-gradient(45deg, #34c759, #00c3d0)', label: 'Meadow' },
  { value: 'conic-gradient(from 0deg, #ff383c, #ffcc00, #34c759, #0088ff, #ff383c)', label: 'Wheel' },
]

// Press the button: the pane swells out of it. Drag a drop on the bar, or press between two for one more colour;
// what is under the bar is Color Picker's own, for the colour that is picked. Delete takes one away.
export default function Demo() {
  return (
    <div className="flex h-[36rem] w-72 max-w-full flex-col pt-4">
      <GlassField name="cover">
        <GlassFieldLabel>Cover of the album</GlassFieldLabel>
        <GlassGradientPicker size="lg" presets={presets} className="w-full" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- The background of a cover, a card, a poster or a slide.
- Colours of a theme that run into each other.
- A value that goes straight into CSS.

**Not for**

- One colour: use Color Picker.
- A choice from a few ready ones: use Radio Cards.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/gradient-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The pane and its colours come from UI SDK, so Gradient Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'

const [cover, setCover] = useState('linear-gradient(90deg, #ff2d55, #6155f5)')

<GlassGradientPicker aria-label="Cover" value={cover} onValueChange={setCover} />
<div style={{ background: cover }} />
```

The value is a CSS gradient. Going in it may have sides, turns and names of colours, with places in percent, as angles or none, from 0 to 100 %; coming out it has hex colours and a percentage for each. `parseGradient` takes one apart into its kind, its angle and its stops, and `formatGradient` writes it again. What cannot be read, such as a place in px or `currentColor`, is shown as the default, and `parseGradient` gives `undefined` for it.

## Examples

### In the page

```tsx
'use client'

import { useState } from 'react'

import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'

// GlassGradientPanel is the pane alone, always open. Its value is CSS, so the poster takes it as it is, all the
// while a drop moves. `alpha={false}` leaves out how opaque a colour is.
// gradient-ok: a gradient is what is chosen here.
export default function Demo() {
  const [sky, setSky] = useState('linear-gradient(200deg, #1d2b64 0%, #8a3f8f 45%, #ff8d6b 80%, #ffd8a8 100%)')
  return (
    <div className="flex w-full max-w-xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
      <div className="flex h-72 w-52 shrink-0 flex-col justify-between rounded-3xl p-5 text-white" style={{ background: sky }}>
        <span className="text-3xl font-semibold tracking-tight text-shadow-[0_1px_8px_rgb(0_0_0/0.35)]">Night train</span>
        <span className="text-sm font-medium text-shadow-[0_1px_6px_rgb(0_0_0/0.5)]">Tbilisi to Batumi, 21:30</span>
      </div>
      <GlassGradientPanel aria-label="Sky" alpha={false} value={sky} onValueChange={setSky} />
    </div>
  )
}
```

`GlassGradientPanel` is the pane alone, always open. It takes the same props but `size`, `showValue`, `chooseLabel`, `surface`, `tempo` and the three of `open`. `onValueChange` runs all the while a drop moves, `onValueCommit` once it is let go.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The gradient, as CSS, when it is yours to keep. A text that is none shows the default. |
| `defaultValue` | `string` | — | The gradient at first, and the one a form's reset goes back to. |
| `onValueChange` | `(value: string) => void` | — | Called all the while it changes. |
| `onValueCommit` | `(value: string) => void` | — | Called once a drop is let go, a key comes up or a button is pressed: for saving. |
| `types` | `('linear' \| 'radial' \| 'conic')[]` | `all three` | Which kinds there are to choose from. With one the button for it goes. |
| `maxStops` | `number` | `8` | So many colours at most. There are always two. |
| `presets` | `(string \| { value, label })[]` | — | Gradients of yours, under the pane: a press takes one. |
| `alpha` | `boolean` | `true` | Whether a colour can be less than opaque. |
| `swatches` | `GlassColorSwatch[]` | — | Colours of yours, as Color Picker takes them. |
| `format` | `'hex' \| 'rgb' \| 'hsl'` | `'hex'` | How the field writes a colour at first. |
| `disabled` | `boolean` | `false` | It cannot be used, and is dimmed. A disabled Field or fieldset does the same. |
| `readOnly` | `boolean` | `false` | Each colour can be picked and read, and none changed. |
| `name` | `string` | — | The form gets the gradient under this name. By default the name of the Field around it. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `typeNames` | `{ linear, radial, conic }` | — | What the three kinds are called, in your language. |
| `stopLabel, addLabel, removeLabel, angleLabel, typeLabel, presetsLabel` | `string` | — | The accessible names of the gradient's own parts. |
| `areaLabel, valueLabel, hueLabel, alphaLabel, formatLabel, pickLabel, swatchesLabel` | `string` | — | The accessible names of the mixer's parts, as Color Picker takes them. |
| `GlassGradientPanel` | `the props above` | — | The pane alone takes `value`, `defaultValue`, `types`, `maxStops`, `presets`, every label and the rest above, and `className`. What follows is the button's. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall. |
| `showValue` | `boolean` | `true` | Its kind and its angle beside the disc. Without it the button is a disc itself. |
| `chooseLabel` | `string` | `'Choose a gradient'` | The accessible name of the button and the pane, where no `aria-label` says it. |
| `open, defaultOpen, onOpenChange` | `boolean, boolean, (open) => void` | — | Whether the pane is open. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | — | Which glass the button is made of. |
| `tempo` | `'default' \| 'quick'` | — | How fast it opens. |
| `className` | `string` | — | On the button: its width, its corners and its place. On the panel: its width (18rem by default) and its corners. |

## Accessibility

- Each colour on the bar is a slider and a stop for Tab. Enter or Space picks it for the mixer below; going past picks nothing. The arrow keys move it by a hundredth, with Shift by a tenth, Home and End to the ends. It says its place and its colour. Delete takes it away; the next one has the focus then.
- The two buttons add and take away a colour too, so no drag is needed.
- In the angle ↑ and ↓ turn by a degree, with Shift to the next 15. The first Enter takes what was written and does not send the form.
- Escape while a drop is held puts the gradient back and leaves the pane open. The next one shuts it, and the focus goes back to the button.
- On a touch screen the page does not scroll under a finger on the bar.

Source: https://liquidglasskit.vercel.app/docs/gradient-picker
