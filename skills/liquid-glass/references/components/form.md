<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassForm

> A form that knows what is wrong with it and says so once. It takes you to the first field that fails, waits while it is sent, and puts what the server answers under the field it is about.

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

/** The server: it takes a second, and knows one address already. */
const join = async (email: string) => {
  await new Promise((done) => setTimeout(done, 1200))
  return email !== 'mina@example.com'
}

// Press Join with the fields empty: the caret goes to the first one that is wrong. Fill them in and
// press it again: the fields wait while the button says so. With mina@example.com the answer comes
// back under the field it is about.
// Behind the form, only the Press demo's fine grid on the page's own colour: plain DOM, every cell
// draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassForm
        className="max-w-80"
        onSubmit={async ({ email }: { email: string }) => {
          if (!(await join(email))) return { email: 'That address has an account.' }
        }}
      >
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your name.</GlassFieldError>
        </GlassField>
        <GlassField name="email">
          <GlassFieldLabel>Email</GlassFieldLabel>
          <GlassInput type="email" required autoComplete="email" placeholder="mina@example.com" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
          <GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError>
        </GlassField>
        {/* The line beside its button: it comes and goes without moving anything. */}
        <div className="flex items-center gap-4">
          <GlassFormMessage sent="You are in. Look for our letter." className="ps-4" />
          <GlassFormSubmit pendingLabel="Joining" successLabel="Joined" className="ms-auto">
            Join
          </GlassFormSubmit>
        </div>
      </GlassForm>
    </div>
  )
}
```

**Use it for**

- Several values sent together: signing up, booking, an address.
- A server that can refuse a value (an address that is taken) after the browser has passed it.

**Not for**

- One action with nothing to fill in: use Action Button.
- Settings that apply as they are changed: use Field in rows.

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/form.json
```

> The browser checks and collects the values; when a message shows and where the focus goes come from UI SDK's Field, so Form needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

<GlassForm
  onSubmit={async ({ email }: { email: string }) => {
    const answer = await join(email)
    if (answer.taken) return { email: 'That address has an account.' }
  }}
>
  <GlassField name="email">
    <GlassFieldLabel>Email</GlassFieldLabel>
    <GlassInput type="email" required className="w-full" />
    <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
  </GlassField>
  <GlassFormMessage sent="You are in." />
  <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
</GlassForm>
```

`onSubmit` runs only when every check has passed. It gets the values as a plain object: a string or a `File` for each name, an array where a name comes more than once, and the button that was pressed if it has a `name`. Return a Promise and the form is pending until it settles: the fields are inert and a second submit does nothing. Return `{ name: message }`, or reject with it, and each message stands under the `GlassField` of that name, the first one with the focus, unless the user has gone on to another part of the page; a new value takes its message away. A message for any other name stands in `GlassFormMessage`. Anything else that is thrown goes to `onSubmitError`, and `GlassFormMessage` says that it did not work.

## Examples

### With a summary

```tsx
'use client'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'

const book = () => new Promise<void>((done) => setTimeout(done, 1200))

// Press Book at once: with `summary` everything that is missing also stands over the fields, and
// each line goes to its own. A line leaves as its field is put right. Reset puts the first values back.
export default function Demo() {
  return (
    <GlassForm summary="Before we can book" className="max-w-lg" onSubmit={book}>
      <GlassFieldRow>
        <GlassField name="name">
          <GlassFieldLabel>Name</GlassFieldLabel>
          <GlassInput required autoComplete="name" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Who is it for?</GlassFieldError>
        </GlassField>
        <GlassField name="phone">
          <GlassFieldLabel>Phone</GlassFieldLabel>
          <GlassInput required type="tel" autoComplete="tel" clearable={false} className="w-full" />
          <GlassFieldError match="valueMissing">Which number can we call?</GlassFieldError>
        </GlassField>
      </GlassFieldRow>
      <GlassField name="guests">
        <GlassFieldLabel>Guests</GlassFieldLabel>
        <GlassNumberInput defaultValue={2} min={1} max={8} />
        <GlassFieldHint>More than eight? Call us.</GlassFieldHint>
      </GlassField>
      <GlassField name="note">
        <GlassFieldLabel optional="Optional">Note</GlassFieldLabel>
        <GlassTextarea rows={2} placeholder="A high chair, a birthday" className="w-full" />
      </GlassField>
      <div className="flex items-center gap-3">
        <GlassFormMessage sent="Booked for Friday, at eight." className="ps-4" />
        <GlassFormReset className="ms-auto" />
        <GlassFormSubmit pendingLabel="Booking" successLabel="Booked">
          Book
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

This example also uses Number Input:

```bash
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/number-input.json
```

A long form can list everything that is wrong over its fields: give `summary` a heading. It is a red Alert that unfolds over them; each line goes to its field, and leaves as the field is put right.

Reset puts the first value back in every field, in Switch, Checkbox, Radio Group and Slider too. One whose value you keep yourself stays as you say: set it in `onReset`.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `GlassForm onSubmit` | `(values, event) => void \| { name: message } \| Promise` | — | Runs with the values once every check has passed. Left out, the form is the browser's own (`action`, `method`). |
| `GlassForm onSubmitError` | `(error: unknown) => void` | — | Called with what `onSubmit` threw or rejected with, when that was not `{ name: message }`. |
| `GlassForm summary` | `ReactNode` | — | A heading: with it, what is wrong is also listed over the fields. |
| `GlassForm …` | `form props` | — | Every native form prop: `onReset`, `noValidate`, `autoComplete`, `className`… |
| `GlassFormSubmit children` | `string` | `'Submit'` | What the button says at rest. |
| `GlassFormSubmit pendingLabel` | `string` | `'Sending'` | What it says while the form is being sent. Write it in the page's language. |
| `GlassFormSubmit successLabel` | `string` | `'Sent'` | What it says once the form was sent, until a value changes. The button is as wide as the longest of the three from the start. |
| `GlassFormSubmit …` | `GlassButton props` | — | Tinted in Apple's blue by default; a `bg-*` of yours or `material="clear"` replaces it. |
| `GlassFormReset` | `GlassButton props` | — | Puts the first values back. Off while the form is being sent. |
| `GlassFormMessage sent` | `ReactNode` | — | The line once the form was sent. |
| `GlassFormMessage failed` | `ReactNode` | `'That did not work. Try again.'` | The line when it could not be sent and nothing else says why. Write it in the page's language. |
| `GlassFormMessage children` | `ReactNode` | — | A line of your own, in place of the form's. |
| `GlassFormMessage tone` | `'red' \| 'green'` | `'red'` | The colour of your own line: red is read out at once, green when there is a pause. |

## Accessibility

- A failed submit moves the focus to the first field that is wrong, whose message describes it. The summary is not announced as well: it is a group of buttons named by its heading.
- While it is sent the form and its button are `aria-busy`, the fields are `inert` and the focus waits on the button; `pendingLabel` and `successLabel` are read out.
- `GlassFormMessage` is an `alert` when something went wrong and a `status` when it was sent.
- With reduced motion nothing shakes and the labels fade; without WebGL2 the buttons are plain ones.

Source: https://liquidglass.onemorethink.dev/docs/form
