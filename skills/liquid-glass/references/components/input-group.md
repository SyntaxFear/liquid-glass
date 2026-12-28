<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassInputGroup

> One field of Input's glass that holds an input and the controls that belong to it: a Copy button, a unit, a count. Around a textarea they stand in a bar under the text.

```tsx
'use client'

import { useRef, useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Press Copy: it lies in the field's own glass, and says Copied for a moment. A press on `https://`
// puts the caret in the input, as a press on a label would.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the field: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [link, setLink] = useState('board.example/porto')
  const [copied, setCopied] = useState(false)
  const back = useRef(0)
  const copy = () => {
    void navigator.clipboard?.writeText(`https://${link}`).catch(() => {})
    setCopied(true)
    clearTimeout(back.current)
    back.current = window.setTimeout(() => setCopied(false), 1600)
  }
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
      <GlassInputGroup size="lg" className="w-96 max-w-full">
        <GlassInputGroupText>https://</GlassInputGroupText>
        <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} spellCheck={false} />
        <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
      </GlassInputGroup>
    </div>
  )
}
```

**Use it for**

- A button that acts on this one value: copy it, show it, make a new one.
- A value with a unit or a currency that can be changed.
- A box to write in with its tools and its count underneath.

**Not for**

- Fixed words or an icon beside the text, or only a clear button: use Input.
- A number that is stepped up and down: use Number Input.
- Buttons with no field among them: use Button Group.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/input-group.json
```

> The behaviour (the native field, a press on a text that goes to it, the form and UI SDK's Field) comes from UI SDK's Input, so Input Group needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'

<GlassInputGroup className="w-96">
  <GlassInputGroupText>https://</GlassInputGroupText>
  <GlassInputGroupInput aria-label="Link to the board" value={link} onValueChange={setLink} />
  <GlassInputGroupButton onClick={copy}>{copied ? 'Copied' : 'Copy'}</GlassInputGroupButton>
</GlassInputGroup>
```

Write what stands in it in reading order. The glass, the text, the sizes and the shake of a value that fails its check are Input's, so the two stand in one form as one material; wrap it in a `GlassField` for a label and errors. There is one body of glass however much it holds: a button in it is a soft capsule, 8 px less tall than the field and 4 px in, so its round end runs along the field's. Its label changes as every glass button's does.

## Examples

### A unit to choose

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowDown01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassMenuRadioGroup, GlassMenuRadioItem } from '@/components/liquid-glass/glass-menu'

const units = [
  { short: 'kg', name: 'Kilograms' },
  { short: 'lb', name: 'Pounds' },
  { short: 'st', name: 'Stones' },
]

// Press the unit: the list swells out of the whole field, on a neck that stretches and snaps. The
// GlassDropdownMenu goes around the group, and its trigger on the button.
export default function Demo() {
  const [unit, setUnit] = useState(units[0])
  return (
    <div className="flex h-72 w-64 max-w-full items-start">
      <GlassField name="weight">
        <GlassFieldLabel>Weight of the parcel</GlassFieldLabel>
        <GlassDropdownMenu>
          <GlassInputGroup size="lg" className="w-full">
            <GlassInputGroupInput inputMode="decimal" defaultValue="4.2" />
            <GlassDropdownMenuTrigger asChild>
              <GlassInputGroupButton aria-label={`Unit: ${unit.name}`}>
                {unit.short}
                <HugeiconsIcon icon={ArrowDown01Icon} />
              </GlassInputGroupButton>
            </GlassDropdownMenuTrigger>
          </GlassInputGroup>
          <GlassDropdownMenuContent align="end">
            <GlassMenuRadioGroup value={unit.short} onValueChange={(next) => setUnit(units.find((u) => u.short === next) ?? units[0])}>
              {units.map((u, i) => (
                // (`--glass-i` is its turn: the rows come in one after another.)
                <GlassMenuRadioItem key={u.short} value={u.short} closeOnSelect style={{ '--glass-i': i } as object}>
                  {u.name}
                </GlassMenuRadioItem>
              ))}
            </GlassMenuRadioGroup>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </GlassField>
    </div>
  )
}
```

This example also uses Dropdown Menu, Field, Menu and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dropdown-menu.json https://liquidglasskit.vercel.app/r/field.json https://liquidglasskit.vercel.app/r/menu.json
```

Put a `GlassDropdownMenu` around the group and its trigger on a button in it, as with a Button Group: the list swells out of the whole field, which holds still under the pointer.

### A box with its bar

```tsx
'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import { Attachment01Icon, SmileIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupSeparator, GlassInputGroupText, GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'

const MOST = 140

// Write a few lines: the glass grows with them and the bar goes down with its edge. What comes after
// the text stands in that bar, and `ms-auto` sends the rest of it to the end.
export default function Demo() {
  const [text, setText] = useState('')
  return (
    <GlassInputGroup className="w-96 max-w-full">
      <GlassInputGroupTextarea aria-label="Update for the team" placeholder="What changed today?" maxLength={MOST} value={text} onValueChange={setText} />
      <GlassInputGroupButton aria-label="Attach a file" className="px-0">
        <HugeiconsIcon icon={Attachment01Icon} />
      </GlassInputGroupButton>
      <GlassInputGroupButton aria-label="Add an emoji" className="px-0">
        <HugeiconsIcon icon={SmileIcon} />
      </GlassInputGroupButton>
      <GlassInputGroupText className="ms-auto">{MOST - text.length} left</GlassInputGroupText>
      <GlassInputGroupSeparator />
      <GlassInputGroupButton disabled={!text.trim()} onClick={() => setText('')}>
        Post
      </GlassInputGroupButton>
    </GlassInputGroup>
  )
}
```

This example also uses Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
```

With `GlassInputGroupTextarea` in place of the input, what comes after it stands in a bar under the text, and the glass grows with the lines. `ms-auto` on one of them sends it, and what follows, to the end.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassInputGroup size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px tall, as Input. What is in it follows. |
| `GlassInputGroup variant` | `'glass' \| 'soft'` | `'glass'` | `soft` is a quiet fill with no glass of its own, for inside something that is glass or a panel already. |
| `GlassInputGroup disabled` | `boolean` | `false` | Turns off the input and every button in it. |
| `GlassInputGroup shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `GlassInputGroup droplet` | `object` | — | A clear button that pinches off the group's end as a droplet, as Input's: `out` while there is something to clear, and the button's own props (`onClick`, an `aria-label`). |
| `GlassInputGroup material` | `'clear' \| 'tinted'` | `'clear'` | Clear glass frosts and bends what is behind; tinted takes the colour of your own `bg-*` class. |
| `GlassInputGroup surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. Under a menu, the menu's own `surface` does. |
| `GlassInputGroup className` | `string` | — | On the glass: its width (18rem by default), its corners and, for tinted glass, its `bg-*`. |
| `GlassInputGroupInput …` | `UI SDK Input` | — | Every native input prop, and `value`, `defaultValue`, `onValueChange` and `controller` (from `createInputController()`). |
| `GlassInputGroupTextarea rows` | `number` | `2` | The lines it has room for while empty. |
| `GlassInputGroupTextarea maxRows` | `number` | `8` | The lines it grows to; past them the text scrolls. |
| `GlassInputGroupTextarea …` | `UI SDK Textarea` | — | Every native textarea prop, and `submitShortcut` and `onSubmit` as on Textarea. |
| `GlassInputGroupButton asChild` | `boolean` | `false` | Puts the button on your own element (a router link) instead of a `<button>`. |
| `GlassInputGroupButton className` | `string` | — | `px-0` makes it a disc, for an icon; give it an `aria-label` then. |
| `GlassInputGroupText` | `span props` | — | What is only read: `https://`, a unit, a count, a shortcut. A press on it goes to the input. |
| `GlassInputGroupSeparator` | `className` | — | A hairline between two of them. |

## Accessibility

- A native input or textarea, named by its Field's label or an `aria-label`; each button is a stop of its own after it, in reading order.
- A button that is only an icon needs an `aria-label`. It can be pressed over the whole height of the field.
- A failed check marks the input `aria-invalid` and moves the focus to it.
- With reduced motion the glass takes its new height at once and the field does not shake; without WebGL2 it is a plain frosted field.

Source: https://liquidglasskit.vercel.app/docs/input-group
