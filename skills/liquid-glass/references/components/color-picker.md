<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassColorPicker

> A colour chosen by hand: a button that shows it, and a pane with the area, the hue and the opacity, whose thumbs are drops of clear glass that show the colour under them larger.

```tsx
'use client'

import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const swatches = [
  { value: '#ff383c', label: 'Red' },
  { value: '#ff8d28', label: 'Orange' },
  { value: '#ffcc00', label: 'Yellow' },
  { value: '#34c759', label: 'Green' },
  { value: '#00c3d0', label: 'Teal' },
  { value: '#0088ff', label: 'Blue' },
  { value: '#6155f5', label: 'Indigo' },
  { value: '#ff2d55', label: 'Pink' },
]

const COLS = 13
const ROWS = 13

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the button: the pane swells out of it. Drag the drop over the colours: it is clear glass, and
// shows the one under it larger. The button at the end of the field writes the same colour as hex, rgb or
// hsl. Behind it, only the Press demo's fine grid on the page's own colour: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[31rem] w-full max-w-xl justify-center pt-20">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-68 max-w-full">
        <GlassField name="color">
          <GlassFieldLabel>Colour of the label</GlassFieldLabel>
          <GlassColorPicker size="lg" defaultValue="#6155f5" swatches={swatches} className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- Any colour will do: a label, a brand, a drawing, a chart.
- Somebody has the code of a colour and wants to paste it.

**Not for**

- Only a few colours are allowed: use Radio Group, or Select with their names.
- One value on a scale, like the brightness of a lamp: use Slider.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/color-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (the drag, the keys on each axis, the pipette, the swatches, the pane, the form, ARIA) comes from UI SDK's Color Picker and Popover, so Color Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'

const [color, setColor] = useState('#1e6ef4')

<GlassColorPicker
  aria-label="Label colour"
  value={color}
  onValueChange={setColor}
  swatches={['#ff383c', '#ffcc00', { value: '#34c759', label: 'Grass' }]}
/>
```

Give it any CSS colour; it answers in hex, `#1e6ef4`, or `#1e6ef4cc` when the colour is not opaque. The field in the pane writes the same colour as hex, rgb or hsl, and takes whatever is pasted into it: a name, `oklch(…)`, or bare numbers. To keep it in another form, use `formatColor(parseColor(color)!, 'oklch')` of `@ui-sdk/react/color`.

## Examples

### The pane alone

```tsx
'use client'

import { contrastRatio, parseColor } from '@ui-sdk/react/color'
import { useState } from 'react'

import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'

/** Black or white, whichever is easier to read on the colour. */
const inkOn = (color: string) => (contrastRatio(parseColor(color)!, parseColor('#fff')!) >= 4.5 ? '#fff' : '#000')

// GlassColorPanel is the pane alone, always open. `onValueChange` runs while the drop moves, so the tag
// takes each colour on the way. With `alpha={false}` the value is always six digits.
export default function Demo() {
  const [color, setColor] = useState('#0a7a5a')
  return (
    <div className="flex w-full max-w-xl flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
      <div className="flex h-60 w-40 flex-col items-center justify-between rounded-3xl px-5 pt-5 pb-6" style={{ backgroundColor: color, color: inkOn(color) }}>
        <span aria-hidden className="size-6 rounded-full bg-[#ececee] dark:bg-[#121315]" />
        <span className="flex flex-col items-center gap-1">
          <span className="text-3xl font-semibold tracking-tight">TBS</span>
          <span className="text-sm font-medium">Tbilisi</span>
        </span>
        <span className="text-[13px] font-medium">Ines Carvalho</span>
      </div>
      <GlassColorPanel aria-label="Colour of the tag" alpha={false} value={color} onValueChange={setColor} />
    </div>
  )
}
```

GlassColorPanel is the same pane, always open in the page, for an editor or a sidebar. `onValueChange` runs all the while a drop moves, so what it colours changes with it. `alpha={false}` takes the opacity away.

### In a row of settings

```tsx
'use client'

import { useState } from 'react'

import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const parts = [
  { name: 'paper', label: 'Paper', at: '#fdf3e1' },
  { name: 'ribbon', label: 'Ribbon', at: '#ff8d28' },
  { name: 'ink', label: 'Ink', at: '#40231a' },
]

// `showValue={false}` leaves only the disc, for a row of settings. `onValueCommit` runs once a drop is let
// go: here it writes when the card was last saved. Each colour goes with the form under its field's name.
export default function Demo() {
  const [colors, setColors] = useState<Record<string, string>>(Object.fromEntries(parts.map(({ name, at }) => [name, at])))
  const [saved, setSaved] = useState(0)
  return (
    <form className="flex w-full max-w-lg flex-col items-center gap-8 sm:flex-row sm:gap-12">
      <div className="relative flex h-48 w-64 shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl" style={{ backgroundColor: colors.paper, color: colors.ink }}>
        <span aria-hidden className="absolute inset-y-0 start-8 w-4" style={{ backgroundColor: colors.ribbon }} />
        <span className="ps-8 text-xl font-semibold">Mei turns forty</span>
        <span className="ps-8 text-sm font-medium">Saturday, 7 pm</span>
      </div>
      <div className="flex w-full max-w-56 flex-col gap-3">
        {parts.map(({ name, label }) => (
          <GlassField key={name} name={name} orientation="horizontal">
            <GlassFieldLabel>{label}</GlassFieldLabel>
            <GlassColorPicker showValue={false} chooseLabel={label} value={colors[name]} onValueChange={(next) => setColors((all) => ({ ...all, [name]: next }))} onValueCommit={() => setSaved((n) => n + 1)} />
          </GlassField>
        ))}
        <p aria-live="polite" className="text-[13px] text-neutral-600 dark:text-neutral-400">
          {saved ? `Saved, ${saved === 1 ? 'once' : `${saved} times`}` : 'Nothing changed yet'}
        </p>
      </div>
    </form>
  )
}
```

With `showValue={false}` the button is only the disc. `onValueCommit` runs once, when a drop is let go or a colour is taken: save there, not on every step of a drag.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | The colour, in any CSS form (controlled). |
| `defaultValue` | `string` | `'#0088ff'` | The colour at first, when the picker keeps it itself; a form's reset goes back to it. |
| `onValueChange` | `(value: string) => void` | — | Called with the new colour, in hex, all the while it changes. |
| `onValueCommit` | `(value: string) => void` | — | Called once a drop is let go, a key pressed, a swatch or a written colour taken. |
| `alpha` | `boolean` | `true` | Whether the colour can be less than opaque. `false`: no second track, and always six digits. |
| `swatches` | `(string \| { value; label })[]` | — | Colours of your own, under the field. Without a `label` a screen reader hears a few English words that describe the colour. |
| `format` | `'hex' \| 'rgb' \| 'hsl'` | `'hex'` | How the field writes the colour at first; its button changes it. The value stays hex. |
| `disabled` | `boolean` | `false` | Dimmed and not interactive. |
| `readOnly` | `boolean` | `false` | It can be read and copied, and not changed. |
| `name` | `string` | — | Submits the colour with the form under this name; a GlassField's `name` does it too. |
| `form` | `string` | — | The id of a form elsewhere on the page. |
| `areaLabel / hueLabel / alphaLabel` | `string` | `'Saturation and brightness' / 'Hue' / 'Opacity'` | The accessible names of the three drops. |
| `valueLabel / formatLabel` | `string` | `'Color' / 'Format'` | The accessible names of the field and of the button at its end. |
| `pickLabel / swatchesLabel` | `string` | `'Pick from the screen' / 'Swatches'` | The accessible names of the pipette and of your own colours. |
| `GlassColorPicker size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `GlassColorPicker showValue` | `boolean` | `true` | Writes the colour beside its disc; without it the button is a disc itself. |
| `GlassColorPicker chooseLabel` | `string` | `'Choose a color'` | The accessible name of the button, with the colour after it, and of the pane, where no `aria-label` says it. |
| `GlassColorPicker open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Whether the pane is open: yours to control, or only at first. |
| `GlassColorPicker surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the button is made of. |
| `GlassColorPicker tempo` | `'default' \| 'quick'` | — | `quick`: it opens in 250 ms and shuts in 200. |
| `className` | `string` | — | On the button, or on the pane of GlassColorPanel: its width, its corners, its place. The panel takes the value, the swatches, `alpha`, `disabled`, `readOnly` and the words, as the picker does. |

## Accessibility

- Each drop is a slider with a name and a value. Arrow keys move it by one, with Shift by ten; Page Up and Page Down go a tenth of the way, Home and End to the ends. On the area, left and right change the saturation, up and down the brightness.
- In the field Enter takes what is written and Escape puts the old colour back. What is no colour shakes the field and is put back too.
- Escape shuts the pane and the focus returns to the button, whose name says the colour.
- The pipette is there only where the browser has one (Chrome and Edge on a computer). A colour is never the only sign of something: write its name beside what it marks.
- With reduced motion the drops are where they belong at once. Without WebGL2 they are plain rings and the pane is frosted.

Source: https://liquidglasskit.vercel.app/docs/color-picker
