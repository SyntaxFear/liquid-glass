<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCalculator

> A calculator on one pane: the four sums, a percentage, a sign. What is written stands over the result, 0.1 + 0.2 is 0.3, and a real keyboard writes, copies and pastes.

```tsx
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'

// Times goes before plus. Type on a real keyboard, press = twice, or paste a number.
export default function Demo() {
  return <GlassCalculator defaultValue={248.5} />
}
```

**Use it for**

- A sum somebody needs on the way: a price, a share, a tip, hours by a rate.
- Beside a number field, in a popover, so that nobody has to leave the page.

**Not for**

- A number that is only typed: use Number Input, or Number Keypad for a thumb.
- A sum the page knows how to do: do it, and show the result.
- Roots, powers and brackets: it has none.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/calculator.json
```

## Usage

```tsx
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'

<GlassCalculator onResult={(result) => setTotal(result)} />
```

Times and divided by go before plus and minus: 2 + 3 × 4 is 14. Pressing `=` once more does the last step again. 200 + 10 % is 220, for a percentage after plus or minus is of what stands before it.

## Examples

### Beside a field

```tsx
'use client'

import { useState } from 'react'

import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'

// A sum beside a field: what comes out goes in as = is pressed, and never less than 0.
export default function Demo() {
  const [price, setPrice] = useState<number | null>(1290)
  return (
    <GlassField className="w-full max-w-72">
      <GlassFieldLabel>Price per night</GlassFieldLabel>
      <div className="flex items-center gap-2">
        <GlassNumberInput value={price} onValueChange={setPrice} min={0} className="min-w-0 flex-1" />
        <GlassPopover>
          <GlassPopoverTrigger className="h-10 px-4">Work out</GlassPopoverTrigger>
          <GlassPopoverContent aria-label="Work out the price">
            <GlassCalculator size="sm" className="w-full" defaultValue={price ?? 0} onResult={(result) => setPrice(Math.max(0, result))} />
          </GlassPopoverContent>
        </GlassPopover>
      </div>
    </GlassField>
  )
}
```

This example also uses Field, Number Input and Popover:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json https://liquidglasskit.vercel.app/r/number-input.json https://liquidglasskit.vercel.app/r/popover.json
```

`onResult` runs as `=` is pressed, with the number and the sum it came from. `defaultValue` is the number it begins with; the first digit begins another one, and a sign goes on with it.

### With a tape

```tsx
'use client'

import { useState } from 'react'

import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'

// Every result with the sum it came from, the newest at the bottom.
export default function Demo() {
  const [tape, setTape] = useState([
    { id: 0, sum: '3 × 48', result: 144 },
    { id: 1, sum: '144 + 12.5', result: 156.5 },
  ])
  return (
    <div className="grid w-full max-w-60 gap-5">
      <ol className="grid gap-1 px-4 text-sm tabular-nums">
        {tape.map((line) => (
          <li key={line.id} className="flex justify-between gap-4">
            <span className="min-w-0 truncate text-neutral-600 dark:text-neutral-400">{line.sum}</span>
            <span className="shrink-0 font-semibold">{line.result.toLocaleString('en')}</span>
          </li>
        ))}
      </ol>
      <GlassCalculator size="sm" defaultValue={156.5} onResult={(result, sum) => setTape((was) => [...was, { id: was.at(-1)!.id + 1, sum, result }].slice(-4))} />
    </div>
  )
}
```

The second word that `onResult` brings is the sum as it is written. Keep it, and you have a tape.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `number \| null` | — | The number that is seen large, when it is yours to keep, or at first. Another `value` from you begins a new sum with it. |
| `onValueChange` | `(value: number \| null) => void` | — | Runs whenever another number is seen large, with every digit and with a result. Null: the sum cannot be done. |
| `onResult` | `(value: number, sum: string) => void` | — | Runs as `=` is pressed. Not for a sum that cannot be done. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Keys of 40, 48 or 64 px, on a pane of 240, 288 or 352 px. With a height of yours (`h-120`) they share it. |
| `locale` | `string` | — | The language of the digits, the point and the thousands. Without it, the page's. |
| `disabled` | `boolean` | `false` | No key can be pressed. Afterwards the focus is where it was. |
| `labels` | `{ calculator, delete, allClear, clear, percent, sign, point, divide, times, minus, plus, equals, error }` | — | The names of its keys, for a screen reader. `error` is seen, in place of a result that there is none of. |
| `className` | `string` | — | On the pane: its width (`w-full`), its height, its corners. |
| `…` | `div props` | — | Every other native prop goes to the pane. |

## Accessibility

- A group of buttons with one tab stop. The arrow keys go from key to key, Home and End to the first and the last.
- With the focus on it a real keyboard writes: digits, `+ - * /`, the point or the comma, `%`, Backspace. Delete clears, F9 changes the sign.
- Enter is `=` for somebody who types, and presses the key for somebody who went to it with Tab or the arrows. Space always presses the key.
- Copy takes the number without its thousands, paste reads one with its thousands and its currency, from a page of another language too. What is not clearly a number, such as `5%`, is left out.
- A result is read out, the digits on the way to it are not.

Source: https://liquidglasskit.vercel.app/docs/calculator
