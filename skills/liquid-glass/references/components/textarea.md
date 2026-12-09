<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassTextarea

> A field of frosted glass for more than one line. Write, and the glass stretches down to make room for each new line; past the last it has room for, the text scrolls.

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { useLayoutEffect, useRef, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { followGlass } from '@/components/liquid-glass/glass-layer'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write a few lines: the glass stretches down to make room for each, and Send steps down with it.
// Press Send with the field empty: the Field shakes and the message rises in under it, and Send
// makes room for it (`onShownChange`); the glass of what moves is told (`followGlass`).
// Send is tinted glass in Apple's system blue, the one colour on the page.
// Behind it, only the Press demo's fine grid on the page's own colour: plain DOM, every cell draws
// its own top and left line, fainter towards the edge.
export default function Demo() {
  const [sent, setSent] = useState(false)
  const [missing, setMissing] = useState(false)
  const row = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (row.current) followGlass(row.current)
  }, [missing])
  return (
    <div className="relative isolate flex min-h-[24rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <form
        className="flex w-80 max-w-full flex-col"
        onSubmit={(event) => {
          event.preventDefault()
          setSent(true)
        }}
      >
        <Field name="note" className="flex flex-col gap-2">
          <FieldLabel className="px-4 text-sm font-medium text-neutral-900 dark:text-white">Note for the driver</FieldLabel>
          <GlassTextarea required placeholder="The gate code, where to leave it…" className="w-full" onValueChange={() => setSent(false)} />
          <GlassInputError match="valueMissing" onShownChange={setMissing}>
            Write a note first.
          </GlassInputError>
        </Field>
        <div ref={row} className={`mt-3 flex justify-end transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${missing ? 'translate-y-9' : ''}`}>
          <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            {sent ? 'Sent' : 'Send'}
          </GlassButton>
        </div>
      </form>
    </div>
  )
}
```

**Use it for**

- Text of a sentence or more: a note, a message, a description.
- A message box that starts as one line and grows (`rows={1}`).

**Not for**

- Short text on one line: use Input.
- Looking for something: use Search.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/textarea.json
```

> The behaviour (the native field, its size, the form and UI SDK's Field) comes from UI SDK's Textarea, so Textarea needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

<Field name="note">
  <FieldLabel>Note for the driver</FieldLabel>
  <GlassTextarea required rows={3} maxRows={8} />
  <GlassInputError match="valueMissing">Write a note first.</GlassInputError>
</Field>
```

Its glass, text and corners are Input's, so the two stand in one form as one material, and one line of it is exactly as tall as an Input of the same `size`. The text has its new line at once and the glass follows within 250 ms, without a swing: a line is written many times a minute. A value that fails its check shakes the field, and `GlassInputError` is its message, as with Input.

## Examples

### A message box

```tsx
import { useRef, useState } from 'react'

import { GlassTextarea, createInputController } from '@/components/liquid-glass/glass-textarea'

// One line until there is more to say. Enter sends, Shift+Enter starts a new line, and past five
// lines the text scrolls. The messages are flat colour on the page's own.
export default function Demo() {
  const [field] = useState(createInputController)
  const [messages, setMessages] = useState(['Are we still on for Friday?'])
  const list = useRef<HTMLDivElement>(null)
  const send = (value: string) => {
    if (!value.trim()) return
    setMessages((before) => [...before, value.trim()].slice(-3))
    field.clear()
  }
  return (
    <div className="flex min-h-[18rem] w-80 max-w-full flex-col justify-end gap-3">
      <div ref={list} aria-live="polite" className="flex flex-col gap-2">
        {messages.map((message, i) => (
          <p key={`${i}-${message}`} className="max-w-[85%] self-end rounded-[18px] bg-[#0088ff] px-3.5 py-2 text-sm leading-5 whitespace-pre-wrap text-white">
            {message}
          </p>
        ))}
      </div>
      <GlassTextarea controller={field} rows={1} maxRows={5} submitShortcut="enter" onSubmit={send} aria-label="Message" placeholder="Message" className="w-full" />
    </div>
  )
}
```

`submitShortcut="enter"` sends with Enter and leaves Shift+Enter for a new line; `mod+enter` is the other way round.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `3` | The lines it has room for while empty. |
| `maxRows` | `number` | `8` | The lines it grows to; past them the text scrolls. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Input's sizes: one line is 32, 40 or 48 px tall. |
| `shake` | `boolean` | `true` | Shake from side to side when the value fails its check, as Input does. |
| `value / defaultValue / onValueChange` | `UI SDK Textarea` | — | The value, for a controlled field, or the one it starts with; and the change, with its reason. |
| `controller` | `InputController` | — | From `createInputController()`: reads, writes, clears and focuses the field from anywhere. |
| `submitShortcut` | `'enter' \| 'mod+enter'` | — | Which keys submit. Without it, Enter always starts a new line. |
| `onSubmit` | `(value: string, details) => void` | — | Runs on that shortcut. Without it, the shortcut submits the form around the field. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Clear glass frosts and bends what is behind; tinted takes the colour of your own `bg-*` class. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `tint` | `number` | `0.74` | Clear glass: how much tint covers the backdrop (0–1). |
| `blur` | `number` | `3.5` | Clear glass: how much the backdrop is frosted, in px. |
| `className` | `string` | — | On the glass: its width (18rem by default), its corners and, for tinted glass, its `bg-*`. |
| `…` | `textarea props` | — | Every native textarea prop goes to the textarea: `name`, `placeholder`, `required`, `maxLength`, `disabled`, `readOnly`… |

## Accessibility

- A native `<textarea>`: editing, selection, spell checking and the form behave as they always do. Name it with a Field's label or `aria-label`.
- A failed check marks it `aria-invalid`, describes it with the message and moves the focus to it.
- With reduced motion the glass takes its new height at once and the field does not shake; without WebGL2 it is a plain frosted field.

Source: https://liquidglass.onemorethink.dev/docs/textarea
