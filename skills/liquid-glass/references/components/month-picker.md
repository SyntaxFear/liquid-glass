<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassMonthPicker

> A month of a year in a form. Press the field and the twelve months swell out of it; one press chooses. The year above them opens twelve years.

```tsx
'use client'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

const COLS = 13
const ROWS = 11

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press the field: the months of a year swell out of it. Press one and they go back in. Press the year for
// twelve of them. With the keys, the arrows go from month to month, and the first letters to one.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM,
// every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[30rem] w-full max-w-xl justify-center pt-12">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="h-fit w-72 max-w-full">
        <GlassField name="month">
          <GlassFieldLabel>Billing month</GlassFieldLabel>
          <GlassMonthPicker size="lg" today="2026-10-16" defaultValue="2026-09" className="w-full" />
        </GlassField>
      </div>
    </div>
  )
}
```

**Use it for**

- A value that is a whole month: a billing month, a statement, the start of a contract.
- From one month to another, with two of them: a report from March to October.

**Not for**

- A day: use Date Picker, or Date Range Picker for two.
- A month and a year that are typed from a card: use an Input.
- A choice of the same few periods (this month, this quarter, this year): use Tabs or Select.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/month-picker.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> The behaviour of what opens (the focus, Escape, a press outside, and the ARIA) comes from UI SDK's Popover, so Month Picker needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

<GlassField name="month">
  <GlassFieldLabel>Billing month</GlassFieldLabel>
  <GlassMonthPicker required min="2025-03" />
  <GlassFieldError match="valueMissing">Choose a month.</GlassFieldError>
</GlassField>
```

The value is a plain string, `"2026-10"`, as a native month field has it, with no time zone. The form gets it under `name`. Without a Field around it, give it an `aria-label`.

In Next.js with Cache Components, put it in a `<Suspense>`: today is only known when the page is asked for.

## Examples

### From one month to another

```tsx
'use client'

import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

// Two of them are a report from one month to another: the first month is the `min` of the second. Press
// Show with nothing in them, or choose a first month after the last: the field shakes and says what is wrong.
export default function Demo() {
  const [from, setFrom] = useState<string | null>(null)
  const [to, setTo] = useState<string | null>(null)
  const [shown, setShown] = useState(false)
  return (
    <form
      className="flex h-[30rem] w-[30rem] max-w-full flex-col gap-4"
      onChange={() => setShown(false)}
      onSubmit={(event) => {
        event.preventDefault()
        setShown(true)
      }}
    >
      <GlassFieldRow>
        <GlassField name="from">
          <GlassFieldLabel>From</GlassFieldLabel>
          <GlassMonthPicker required today="2026-10-16" min="2024-03" max="2026-10" value={from} onValueChange={setFrom} className="w-full" />
          <GlassFieldError match="valueMissing">Choose the first month.</GlassFieldError>
        </GlassField>
        <GlassField name="to">
          <GlassFieldLabel>To</GlassFieldLabel>
          <GlassMonthPicker required today="2026-10-16" min={from ?? '2024-03'} max="2026-10" value={to} onValueChange={setTo} className="w-full" />
          <GlassFieldError match="valueMissing">Choose the last month.</GlassFieldError>
          <GlassFieldError match="rangeUnderflow">This is before the first month.</GlassFieldError>
        </GlassField>
      </GlassFieldRow>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {shown ? 'Shown' : 'Show report'}
        </GlassButton>
      </div>
    </form>
  )
}
```

This example also uses Button:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

Two of them, the first month the `min` of the second. A month that fails its check shakes the field, and a `GlassFieldError` says why: `valueMissing`, `rangeUnderflow` (before `min`) and `rangeOverflow` (after `max`).

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | — | The month, `"2026-10"`. `null` is none. |
| `defaultValue` | `string \| null` | `null` | What it starts with when it keeps its own value, and goes back to when its form resets. |
| `onValueChange` | `(value: string \| null) => void` | — | Called with the new month, or `null` when it is taken away. |
| `min / max` | `string` | — | The earliest and the latest month that can be chosen. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: 32, 40 or 48 px tall. |
| `placeholder` | `string` | — | What the field says while there is no month. By default the `chooseLabel`. |
| `name` | `string` | — | The form gets the value under this name. By default the name of the Field around it. |
| `required / disabled / readOnly / form` | `boolean / string` | — | As on a native input. With `required` there is no Clear. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Whether the months are open. |
| `locale` | `string` | — | The language of the names. By default the page's. |
| `today` | `string` | — | Today, `"2026-10-16"`. By default by the visitor's own clock. |
| `chooseLabel` | `string` | `'Choose a month'` | The accessible name of what opens, where the field has no `aria-label`. |
| `currentLabel / clearLabel` | `ReactNode` | `'This month' / 'Clear'` | The two buttons under the months. |
| `previousLabel / nextLabel` | `string` | `'Previous' / 'Next'` | The accessible names of the arrows: a year back or on, or twelve. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass the field is, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tempo` | `'default' \| 'quick'` | — | `quick` opens in 250 ms and shuts in 200. By default the page's (`setGlassTempo`). |
| `className` | `string` | — | Its width (`w-full`; 14rem by default) and its place. |
| `…` | `div props` | — | Every other native prop goes to the element around the field: `title`, `onBlur`, `data-*`… The `id` goes to the button. |

## Accessibility

- The field is one button. Its name is the label and the month, or the label and that there is none yet.
- Enter, Space and the up and down arrows open it, with the focus on the chosen month or on this one. The arrows go from month to month and on into the next year, Page Up and Page Down by a year, and letters to the month that begins with them.
- Escape goes from the years back to the months and from the months back to the field.
- The month it is has a dot and its own colour, and is read out as the current one.
- With reduced motion it only fades. Without WebGL2 the field and the pane are plain and frosted.

Source: https://liquidglasskit.vercel.app/docs/month-picker
