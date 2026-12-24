<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassOtpInput

> A one-time code, with a cell of glass for each of its characters. A digit drops into its cell while the lit rim moves on to the next; a code that is right sends a light across them all.

```tsx
'use client'

import { useState } from 'react'

import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

// Write 482 196, or paste it with its space: each digit drops into its cell while the lit rim moves
// on, and a light runs across. Any other six digits are wrong: they turn red and shake, and the next
// digit begins a new code.
// Behind it, only the Press demo's fine grid on the page's own colour, centred on the cells: plain
// DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)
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
      <GlassOtpInput
        aria-label="Code from the message"
        groups={[3, 3]}
        onValueChange={() => setAnswer(null)}
        onComplete={(code) => setAnswer(code === '482196' ? 'right' : 'wrong')}
        success={answer === 'right'}
        invalid={answer === 'wrong'}
      />
      <p role="status" className="absolute top-[calc(50%+44px)] text-sm text-neutral-600 dark:text-neutral-400">
        {answer === 'right' ? 'That is it. You are in.' : answer === 'wrong' ? 'Not that one. Try 482 196.' : 'The code is 482 196'}
      </p>
    </div>
  )
}
```

**Use it for**

- A code from a message, an email or an authenticator app.
- A short PIN, with `mask`; the number on a ticket, with `pattern`.

**Not for**

- A password: use Password Input.
- Anything of no fixed length, or longer than eight: use Input.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/otp-input.json
```

> The behaviour (the one input under the cells, the caret between them, the keys, the paste, the form) comes from UI SDK's OTP Input, so OTP Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

const [answer, setAnswer] = useState<'right' | 'wrong' | null>(null)

<GlassOtpInput
  aria-label="Code from the message"
  groups={[3, 3]}
  onValueChange={() => setAnswer(null)}
  onComplete={async (code) => setAnswer((await verify(code)) ? 'right' : 'wrong')}
  success={answer === 'right'}
  invalid={answer === 'wrong'}
/>
```

`onComplete` runs when the last cell is filled, whoever filled it: a hand, a paste, or the phone that read the message. A paste may have spaces and dashes in it. `invalid` turns the cells red, shakes them and takes the whole code, so that the next digit begins a new one; `success` turns them green, from the first to the last. Say either in words too: colour alone does not reach everybody.

## Examples

### Letters, a PIN, a form

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'

// A PIN of four shows dots. The code on a ticket has letters in it, and takes nothing else. Send the
// form with a cell empty: it waits, and says so.
export default function Demo() {
  return (
    <GlassForm className="max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="ticket">
        <GlassFieldLabel>Ticket</GlassFieldLabel>
        <GlassOtpInput size="sm" groups={[4, 3]} pattern="alphanumeric" autoComplete="off" defaultValue="KZB4" required />
        <GlassFieldHint>Seven letters and digits, on its back.</GlassFieldHint>
        <GlassFieldError>The ticket has seven.</GlassFieldError>
      </GlassField>
      <GlassField name="pin">
        <GlassFieldLabel>PIN of the door</GlassFieldLabel>
        <GlassOtpInput length={4} mask autoComplete="off" required />
        <GlassFieldError>The PIN has four digits.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The door is open." className="ps-4" />
        <GlassFormSubmit pendingLabel="Opening" successLabel="Open" className="ms-auto">
          Open
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/form.json
```

`pattern` says which characters are taken: `digits`, `letters`, `alphanumeric` or an expression for one of them. `groups` puts a dash between the cells that stand apart. In a form a code that is not whole holds it back, and a GlassField's error turns the cells red as `invalid` does. For anything that is not sent in a message, turn the autofill off with `autoComplete="off"`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | How many characters the code has, 4 to 8. With `groups`, as many as they say. |
| `groups` | `number[]` | — | How many cells stand together, with a dash between: `[3, 3]`. |
| `onComplete` | `(code: string) => void` | — | Called with the whole code when the last cell is filled. |
| `invalid` | `boolean` | `false` | The code is wrong: red, shaken, and taken as a whole. A GlassField's `invalid` does it too. |
| `success` | `boolean` | `false` | The code is right: green, and a light runs across. |
| `mask` | `boolean` | `false` | Dots in place of the characters, for a PIN. Not a password field: the input holds the text as it is. |
| `pattern` | `'digits' \| 'letters' \| 'alphanumeric' \| RegExp` | `'digits'` | Which characters are taken; anything else is left out. |
| `value / defaultValue / onValueChange` | `string` | — | The code, for a controlled field, or the one it starts with; and the change, with its reason. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The cells are 36 × 44, 44 × 52 or 52 × 60 px. Where there is no room they get narrower. |
| `autoComplete` | `string` | `'one-time-code'` | Has the phone offer the code out of its message. |
| `inputMode` | `string` | — | The keyboard of a touch screen. Default: numbers for digits, letters otherwise. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. |
| `name / form` | `string` | — | The code is sent with the form under this name; a GlassField's `name` does it too. |
| `controller` | `OTPInputController` | — | From `createOTPInputController()`: reads, sets, empties and focuses it from anywhere. |
| `shake` | `boolean` | `true` | Shake from side to side when the code fails its check, as Input does. |
| `surface` | `'hybrid' \| 'liquid' \| 'frosted'` | `'hybrid'` | Which glass, as on Input. Without it, the nearest `GlassSurfaceProvider` decides. |
| `className` | `string` | — | On the row: the room between the cells (`gap-*`, 8 px by default). |
| `cellClassName` | `string` | — | On each cell: a size or corners of your own. |
| `id / autoFocus / aria-*` | `input props` | — | Go to the input. Every other prop goes to the row. |

## Accessibility

- To a screen reader it is one text field, named by a GlassField's label or an `aria-label`; the cells are only a picture of it.
- ← and → go from cell to cell, Home and End to the ends, and a digit takes the place of the one it is on. Backspace empties cells from the last. A press on a filled cell goes to it.
- A code reads from the left in every language, also where the page reads from the right.
- With reduced motion digits and the lit rim are there at once, and no light runs; without WebGL2 the cells are plain frosted ones.

Source: https://liquidglass.onemorethink.dev/docs/otp-input
