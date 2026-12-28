<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassNumberInput

> A number with a minus and a plus at its two ends, in one field of glass. Step it and the figure rolls the way it goes; press the figure and it is a plain field to write in.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press plus or minus, or hold one: the figure rolls the way it goes. At 1 and at 12 the field gives a
// small nudge and stops. Press the figure to write another; the arrow keys and the wheel step it too.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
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
      <GlassField name="guests" className="w-48">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput size="lg" defaultValue={9} min={1} max={12} decrementLabel="One guest fewer" incrementLabel="One guest more" />
      </GlassField>
    </div>
  )
}
```

**Use it for**

- A small amount that is mostly changed by one or two: guests, copies, a quantity.
- An exact figure with a unit, a currency or a percent.

**Not for**

- A rough value out of a range, where the exact figure matters less: use Slider.
- Digits that are not an amount (a card, a postcode, a code): use Input with `inputMode="numeric"`.
- A date or a time: use Date Picker or Time Picker.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-input.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour (reading and writing numbers in the page's language, the steps, the holding, the keys, the wheel and what the form gets) comes from UI SDK's Number Input, so Number Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

<GlassField name="guests">
  <GlassFieldLabel>Guests</GlassFieldLabel>
  <GlassNumberInput defaultValue={2} min={1} max={12} />
</GlassField>
```

Press a button, or hold it and the number runs until you let go or the range ends. The figure is Slider's counter: its drums turn the way the value went, and a new step catches them where they are. Press the figure, or reach it with Tab, and it is a plain field with a caret; leave it, and what was written is read, put on a step and between `min` and `max`. A step past either end gives the field a small nudge, Input's shake at half its width, once for each press.

## Examples

### Formats, and chevrons at the end

```tsx
import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

// The number is written as the page's language writes it, and read back the same way: type 1,300 or
// 1300. The form gets 1300. `stacked` puts both buttons at the end, for a column of figures.
export default function Demo() {
  return (
    <GlassFieldRow className="max-w-lg">
      <GlassField name="budget">
        <GlassFieldLabel>Budget</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={1250} min={0} step={50} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
      </GlassField>
      <GlassField name="discount">
        <GlassFieldLabel>Discount</GlassFieldLabel>
        <GlassNumberInput className="w-full" defaultValue={0.15} min={0} max={1} step={0.05} format={{ style: 'percent' }} />
      </GlassField>
      <GlassField name="weight">
        <GlassFieldLabel>Weight</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={72.5} min={0} step={0.5} format={{ style: 'unit', unit: 'kilogram' }} />
      </GlassField>
      <GlassField name="seat">
        <GlassFieldLabel>Seat height</GlassFieldLabel>
        <GlassNumberInput className="w-full" layout="stacked" defaultValue={46} min={38} max={58} format={{ style: 'unit', unit: 'centimeter' }} />
      </GlassField>
    </GlassFieldRow>
  )
}
```

`format` takes the options of `Intl.NumberFormat`: a currency, a unit, a percent (a fraction: 15% is `0.15`). Typing accepts the same format or the bare number, and the form gets the number as it is. `layout="stacked"` puts both buttons at the end, for a column of figures; on a phone the two wide buttons of `split` are easier to press.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue / onValueChange` | `number \| null` | — | The number, `null` for an empty field: yours to control, or the one it starts with; and the change, with its reason (`increment-press`, `step-key`, `input-change`…). |
| `onValueCommit` | `(value, details) => void` | — | Runs once an interaction has ended: a button or a key let go, a written number taken. For saving. |
| `min / max` | `number` | — | The ends of the range. A written number past them is put back to the nearest. |
| `step` | `number` | `1` | How far one step goes (0.01 for a percent). |
| `largeStep` | `number` | `10 steps` | How far Page Up, Page Down and Shift with an arrow key or a button go. |
| `smallStep` | `number` | `a tenth of a step` | How far Alt with an arrow key goes. |
| `format` | `Intl.NumberFormatOptions` | — | How the number is written: `{ style: 'currency', currency: 'EUR' }`, a unit, a percent. |
| `locale` | `string` | — | The language it is written in. Default: the page's. |
| `wheel` | `boolean` | `true` | The wheel steps it, only while the field has the focus. |
| `layout` | `'split' \| 'stacked'` | `'split'` | Minus and plus at the two ends, or two chevrons at the end. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. |
| `variant` | `'glass' \| 'soft'` | `'glass'` | `soft` is a quiet fill with no glass of its own, for inside something that is glass or a panel already. |
| `decrementLabel` | `string` | `'Decrease'` | The minus's accessible name. Write it in the page's language. |
| `incrementLabel` | `string` | `'Increase'` | The plus's accessible name. |
| `name / form` | `string` | — | Submits the number as it is, `1234.5`, never as it is written. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `controller` | `NumberInputController` | — | From `createNumberInputController()`: reads, sets and steps it from anywhere. |
| `material / surface / shake` | `GlassInputGroup props` | — | The glass, and the shake of a value that fails its check, as on Input Group. |
| `className` | `string` | — | On the glass: its width (8, 10 or 12rem by `size`), its corners and, for tinted glass, its `bg-*`. |
| `inputClassName` | `string` | — | On the native input inside. |
| `…` | `input props` | — | Every other native input prop goes to the input: `placeholder`, `aria-label`, `autoFocus`… |

## Accessibility

- A text field with a number keyboard on a phone. The arrow keys step it, Page Up and Page Down go ten steps (`largeStep`), Home and End to the ends of the range.
- The buttons are named, and out of the tab order: the keys do the same from the field. At an end the button says it is unavailable.
- The drums are a picture of the number, hidden from screen readers; the field holds the number itself.
- With reduced motion the new number is simply there and the field does not nudge; without WebGL2 it is a plain frosted field.

Source: https://liquidglasskit.vercel.app/docs/number-input
