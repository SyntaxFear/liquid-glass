<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCardInput

> A payment card in one field of glass: number, date and security code. The number is grouped as on the card and says whose it is, each part that is whole hands the caret on, and on a phone the field has two lines.

```tsx
'use client'

import { useState } from 'react'

import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'

const COLS = 13
const ROWS = 7
/** Fainter towards the edge. */
const fade = (x: number, y: number) => Math.max(0, 1 - Math.hypot((x - 6) / 7, (y - 3) / 4))

// Test numbers of payment providers, which belong to nobody. Empty the field and write one: the number is
// grouped as you go, says whose it is, and hands the caret on. Try 3782 822463 10005, whose code has four
// digits, or 5555 5555 5555 4444. The lines give the clear glass something to bend.
export default function Demo() {
  const [complete, setComplete] = useState(true)
  return (
    <div className="relative isolate flex h-72 w-full max-w-xl flex-col items-center justify-center gap-3 overflow-hidden">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCardInput aria-label="Card number" defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} onValueChange={(_, details) => setComplete(details.complete)} />
      <p aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        {complete ? 'Complete' : 'Not complete yet'}
      </p>
    </div>
  )
}
```

**Use it for**

- A card that your own page hands to a payment provider.
- A checkout, or the card on file in the settings of an account.

**Not for**

- Where your provider wants its own field in the page (a frame of theirs): use that, and card numbers never touch your code.
- A code that was sent to a phone: use OTP Input.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/card-input.json
```

The code on this page also uses Field:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/field.json
```

> It sends nothing anywhere. Whoever takes card numbers on a server of their own answers for them (PCI DSS): hand what `onValueChange` gives to your payment provider's code in the browser, and keep it out of your logs, your analytics and your storage. A form sends no part of the card unless you give this input a `name`.

> It checks that a card is written right: the length and the last digit of the number, a date that is not past, the length of the code. It cannot know whether there is such a card.

> Its three inputs and the Field it stands in are UI SDK's, so Credit Card Input needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

<GlassField>
  <GlassFieldLabel>Card</GlassFieldLabel>
  <GlassCardInput required className="w-full" onValueChange={(card, { complete }) => setCard(complete ? card : null)} />
  <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
  <GlassFieldError match="customError" />
</GlassField>
```

Spaces and dashes may be written or not. `5` in the date can only be May; `12/2034` and `1234` are the same date, and so is a pasted or filled in `2034-12`. What you get is plain: the digits of the number, `MM/YY`, and the digits of the code. The error without words of its own says what is wrong, in the words of `labels`.

## Examples

### In a form, on two lines

```tsx
'use client'

import { useState } from 'react'

import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

// Narrow, it stands on two lines. The date is past: press Pay, and the form waits, says why and takes the
// caret there. Only two kinds of card are taken here. Your code would hand `card` to its payment provider;
// the form itself sends no part of it, since the input has no `name`.
export default function Demo() {
  const [card, setCard] = useState<GlassCardValue>({ number: '5555555555554444', expiry: '01/24', cvc: '321' })
  return (
    <GlassForm className="min-h-[21rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="holder">
        <GlassFieldLabel>Name on the card</GlassFieldLabel>
        <GlassInput required autoComplete="cc-name" defaultValue="Hollis Reed" className="w-full" />
        <GlassFieldError match="valueMissing">Enter the name on the card.</GlassFieldError>
      </GlassField>
      <GlassField name="card">
        <GlassFieldLabel>Card</GlassFieldLabel>
        <GlassCardInput required value={card} onValueChange={setCard} brands={['visa', 'mastercard']} className="w-full" />
        <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
        <GlassFieldError match="customError" />
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Paid. Thank you." className="ps-4" />
        <GlassFormSubmit pendingLabel="Paying" successLabel="Paid" className="ms-auto">
          Pay $24
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
```

This example also uses Form:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json
```

Give it 250 px or more, and 280 where a number may have 19 digits (in a window under 640 px, where letters are larger, 31rem on one line): in less its end is cut until one goes there. A UnionPay number may have 16 to 19 digits: there the caret goes on at 19, or with Tab. Where it is narrower than about 28rem the date, the code and the brand stand under the number. A part that is left wrong turns red as one goes on; the words come when the form is held back. A form that is held back takes the caret to the part that is wrong, which turns red. With `brands`, any other card is not accepted.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `{ number?, expiry?, cvc? } \| null` | — | The card as far as it is written, when it is yours to keep: digits, `MM/YY`, digits. `null` empties it. |
| `defaultValue` | `{ number?, expiry?, cvc? }` | — | What it begins with, when the field keeps it itself. |
| `onValueChange` | `(value, { brand, complete }) => void` | — | Called with every change, with whose card it is (`null` while its first digits do not say) and whether all three parts are written right. |
| `brands` | `('visa' \| 'mastercard' \| 'amex' \| 'discover' \| 'diners' \| 'jcb' \| 'unionpay' \| 'maestro')[]` | — | Only cards of these brands. Default all. |
| `marks` | `{ [brand]: ReactNode }` | — | Your own pictures for brands, in place of their names. |
| `labels` | `Partial<GlassCardLabels>` | — | Its words, in the page's language: the names of the three parts, what stands in them while they are empty, and what is said when one is wrong. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32, 40 or 48 px a line, as Input. |
| `disabled / readOnly / required` | `boolean` | `false` | As on a native input. With `required` a form asks for a card; without it an empty one is right, and one that is begun has to be finished. |
| `name / form` | `string` | — | With a name a form sends `name-number`, `name-expiry` and `name-cvc`. Without one it sends none of it. |
| `shake` | `boolean` | `true` | Shake from side to side when it fails its check, as Input does. |
| `surface / material` | `as Input Group` | — | Which glass the field is made of. |
| `className` | `string` | — | On the glass: its width (28rem by default) and its corners. |
| `…` | `input props` | — | Every other native prop goes to the number's input: `aria-label`, `autoFocus`, `onBlur`… |

## Accessibility

- Three native inputs with names of their own, the keyboard of digits on a phone, and `autocomplete` for cards, so that the browser can fill them in.
- A part that is whole hands the caret on as you write, never as the browser fills it in. Backspace in an empty part goes back; so do ← at its start and → at its end.
- The brand is said once it is known. A part that is wrong is marked for a screen reader too, which reads why with that part.
- It reads from the left in every language, as a card does.

Source: https://liquidglasskit.vercel.app/docs/card-input
