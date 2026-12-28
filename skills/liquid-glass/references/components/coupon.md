<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCoupon

> Something off: how much, for what and until when, with a code to copy or to take at once.

```tsx
'use client'

import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

const wait = () => new Promise((resolve) => setTimeout(resolve, 900))

// Copy the code, or press Apply: it waits for the shop, says Applied and stays so. The second one has seen its
// last day: it says so, and cannot be taken.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={wait} />
      <GlassCoupon offer="$5 off" title="Autumn days" description="From $40" code="LEAVES5" expires="2026-11-30" onApply={wait} />
    </div>
  )
}
```

**Use it for**

- A code for a discount, in a cart, an account or a letter to a customer.
- An offer with a last day, which says by itself when it is over.

**Not for**

- The thing that is sold: use Product Card.
- News for everybody at the top of the page: use Banner.
- What is shown at a door: use Ticket.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/coupon.json
```

> The copy button is UI SDK's, so Coupon needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

<GlassCoupon
  offer="20% off"
  title="Your first order"
  description="On everything but gift cards"
  code="HELLO20"
  expires="2027-01-31"
  onApply={(code) => cart.apply(code)}
/>
```

Return a Promise from `onApply` and the button waits for it. Answer `false`, or let it fail, and it says that the code is not valid and can be pressed again. Once it is taken it stays so; to keep that yourself, give `applied` and listen to `onAppliedChange`.

The last day still counts, by the clock of whoever looks at it. After it the coupon says that it has expired and can no longer be taken. Your server has the last word, of course.

## Examples

### Over a picture

```tsx
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

// Over a picture it is a card of glass, and the picture is seen in its notches. Without `onApply` and
// without a code it is only read.
export default function Demo() {
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center overflow-clip rounded-[20px] bg-[#f2c14e] px-6 py-14">
      <span aria-hidden className="absolute -top-10 left-10 -z-10 size-48 rounded-full bg-[#e4573d]" />
      <span aria-hidden className="absolute right-6 -bottom-16 -z-10 size-60 rounded-full bg-[#2b7a99]" />
      <GlassCoupon variant="glass" offer="Free delivery" title="All of this week" description="No code needed, on every order over $50" className="max-w-md" />
    </div>
  )
}
```

With `variant="glass"` it is a card of glass, and the picture is seen in its notches. Without a `code` and without `onApply` it is only read. Where it is narrower than 400 px, what one gets stands over the rest.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `offer` | `ReactNode` | — | What one gets, in a few large words: "20% off", "Free delivery". |
| `title` | `ReactNode` | — | What it is for: the name of the coupon. |
| `description` | `ReactNode` | — | A quieter line: what it does not go for. |
| `code` | `string` | — | The code, with a button that copies it. |
| `expires` | `string \| null` | — | Its last day, as `2027-01-31`. After it the coupon has expired. |
| `onApply` | `(code: string) => unknown` | — | Runs when it is to be taken. Return a Promise and the button waits; `false` or a failure means that it was not. Without it there is no button. |
| `applied / defaultApplied` | `boolean` | `false` | Whether it is taken: yours to keep, or only at first. |
| `onAppliedChange` | `(applied: boolean) => void` | — | Runs when it has been taken. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `plain` is a plate, for many. `glass` is a card of glass, for one over a picture. |
| `applyLabel` | `string` | `'Apply'` | What the button says. |
| `pendingLabel / successLabel / errorLabel` | `string` | `'Checking' / 'Applied' / 'Not valid'` | What it says while a Promise runs, once the coupon is taken, and when it was not. |
| `expiredLabel` | `string` | `'Expired'` | In place of the date, and on the button, after the last day. |
| `expiresLabel` | `(date: string) => string` | — | The words of the last day. "Until January 31" by default, with the year where it is another. |
| `copyLabel / copiedLabel` | `string` | `'Copy' / 'Copied'` | The name of the button that copies the code, and what is said once it is copied. |
| `locale` | `string` | — | The language of the date. By default the page's (`<html lang>`). |
| `className` | `string` | — | On the coupon: its width (that of its place by default), its corners. |

## Accessibility

- A group named after the offer and the title: "20% off Your first order". The button is named after the title too: "Apply Your first order".
- While it waits, once it is taken and when it was not, the word is announced, and the focus stays on the button.
- What has expired says so in words, not only by its colour.
- The stitches and the notches are only seen.

Source: https://liquidglasskit.vercel.app/docs/coupon
