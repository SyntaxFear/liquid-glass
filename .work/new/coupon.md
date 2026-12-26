---
slug: coupon
title: Coupon
name: GlassCoupon
file: glass-coupon.tsx
kind: content
after: shopping-cart
sdk: none
---
## decided
Something off: how much, for what and until when, with a code that is copied or taken at once. Product Card is the thing itself, Banner says something once to everybody, Ticket is shown at a door.

| Piece | Part |
| --- | --- |
| the sheet with its notches | `glass-tear.tsx`, which Ticket has too: `PLATE`, or `GlassCard` with `SURFACE_CARD`, 20 px corners |
| the code | a soft capsule of 40 px, `GlassCopyButton` `variant="soft"` in it |
| the button | `glass-ask-button.tsx`, 40 px; `done` keeps it at Applied, `of` is the code |
| the day | `useToday` of `glass-dates.ts` |

Glass on glass: none. Plain has no canvas; on glass the buttons are soft.
Open, and decided: nothing is torn off as it is taken, since the coupon stays to be read. The last day itself still counts, in the visitor's own zone. Expired words are quiet and not dimmed, so they keep 4.5:1. The notches are cut by a polygon and not by a mask: Chrome draws a mask no further than the box, and the shadow had a gap under each notch.
## page
```ts
{
    slug: 'coupon',
    group: 'components',
    title: 'Coupon',
    name: 'GlassCoupon',
    description: 'Something off: how much, for what and until when, with a code to copy or to take at once.',
    verb: 'Redeem',
    signature: 'Copy the code, or take it: the button waits, says Applied and stays so.',
    hero: 'glass-coupon-basic',
    blocks: [
      {
        type: 'when',
        use: ['A code for a discount, in a cart, an account or a letter to a customer.', 'An offer with a last day, which says by itself when it is over.'],
        avoid: ['The thing that is sold: use Product Card.', 'News for everybody at the top of the page: use Banner.', 'What is shown at a door: use Ticket.'],
      },
      { type: 'install', item: 'coupon' },
      {
        type: 'note',
        text: 'The copy button is UI SDK\'s, so Coupon needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

<GlassCoupon
  offer="20% off"
  title="Your first order"
  description="On everything but gift cards"
  code="HELLO20"
  expires="2027-01-31"
  onApply={(code) => cart.apply(code)}
/>`,
      },
      {
        type: 'p',
        text: 'Return a Promise from `onApply` and the button waits for it. Answer `false`, or let it fail, and it says that the code is not valid and can be pressed again. Once it is taken it stays so; to keep that yourself, give `applied` and listen to `onAppliedChange`.',
      },
      {
        type: 'p',
        text: 'The last day still counts, by the clock of whoever looks at it. After it the coupon says that it has expired and can no longer be taken. Your server has the last word, of course.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-coupon-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: 'With `variant="glass"` it is a card of glass, and the picture is seen in its notches. Without a `code` and without `onApply` it is only read. Where it is narrower than 400 px, what one gets stands over the rest.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'offer', type: 'ReactNode', description: 'What one gets, in a few large words: "20% off", "Free delivery".' },
          { name: 'title', type: 'ReactNode', description: 'What it is for: the name of the coupon.' },
          { name: 'description', type: 'ReactNode', description: 'A quieter line: what it does not go for.' },
          { name: 'code', type: 'string', description: 'The code, with a button that copies it.' },
          { name: 'expires', type: 'string | null', description: 'Its last day, as `2027-01-31`. After it the coupon has expired.' },
          { name: 'onApply', type: '(code: string) => unknown', description: 'Runs when it is to be taken. Return a Promise and the button waits; `false` or a failure means that it was not. Without it there is no button.' },
          { name: 'applied / defaultApplied', type: 'boolean', default: 'false', description: 'Whether it is taken: yours to keep, or only at first.' },
          { name: 'onAppliedChange', type: '(applied: boolean) => void', description: 'Runs when it has been taken.' },
          { name: 'variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain` is a plate, for many. `glass` is a card of glass, for one over a picture.' },
          { name: 'applyLabel', type: 'string', default: "'Apply'", description: 'What the button says.' },
          { name: 'pendingLabel / successLabel / errorLabel', type: 'string', default: "'Checking' / 'Applied' / 'Not valid'", description: 'What it says while a Promise runs, once the coupon is taken, and when it was not.' },
          { name: 'expiredLabel', type: 'string', default: "'Expired'", description: 'In place of the date, and on the button, after the last day.' },
          { name: 'expiresLabel', type: '(date: string) => string', description: 'The words of the last day. "Until January 31" by default, with the year where it is another.' },
          { name: 'copyLabel / copiedLabel', type: 'string', default: "'Copy' / 'Copied'", description: 'The name of the button that copies the code, and what is said once it is copied.' },
          { name: 'locale', type: 'string', description: 'The language of the date. By default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'On the coupon: its width (that of its place by default), its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A group named after the offer and the title: "20% off Your first order". The button is named after the title too: "Apply Your first order".',
          'While it waits, once it is taken and when it was not, the word is announced, and the focus stays on the button.',
          'What has expired says so in words, not only by its colour.',
          'The stitches and the notches are only seen.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'coupon', title: 'GlassCoupon', description: 'Redeem: something off, with a code that is copied or taken at once and a last day after which it says that it has expired.', entries: [liquid('glass-coupon.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'coupon', text: 'Coupon: something off, for what and until when. Copy its code or take it at once; after its last day it says so.' },
```
## task
Show a discount code that people can copy or apply to their order, with its last day.
## also
voucher|promo code|discount code|promotion|gift voucher|offer
## skill
| Redeem | a discount, its code and its last day | `GlassCoupon` | `coupon` |
## imports
| `GlassCoupon` | `glass-coupon` | `offer`, `title`, `description`, `code`, `expires`, `onApply`, `applied`, `variant` |
## agents
- `glass-coupon.tsx` (redeem): `glass-tear.tsx` is the sheet with a stub and two notches, for Ticket too: PLATE or GlassCard, cut by one `clip-path` polygon that reaches 60 px past the box, so that the shadow stays; no mask, which Chrome draws no further than the box. Beside each other the width of the stub says where the notches are, in CSS (`--tear-x`, turned over right to left); one under the other a layout effect measures the stitches (`--tear`). Before the glass draws a frost is not cut by a clip-path, so it has no saturation there. That it is taken belongs to one code: with another in its place it is not. `useToday` is null on the server, so nothing has expired there.
## index
export { GlassCoupon, type GlassCouponProps } from './glass-coupon'
## shared
- `glass-ask-button.tsx` (mine): `done`, and `false` from `onAsk` is a no.
- `glass-tear.tsx`: new, internal.
## edges
- The value: `applied` kept at no by its owner, said yes by its owner, another code under a taken one, a late answer to the code before.
- Data: no code, no button, neither, 40 of them, words with no end, a date that is none.
- Time: the last day and the day after, in Kiritimati and Pago Pago; German, with the year.
- Forms: nothing in it sends the form.
- Pointer and keyboard: Enter twice while it waits (asked once), a press on Applied and on Expired; what lies under a notch gets the press.
- Where it stands: the places and looks of `edges.cjs`, in a dialog, 340 px, right to left; the notches lie on the stitches each time.
- Glass and theme: light, dark, no WebGL2, glass on a dark phone; looked at.
- Motion: only the kit's own swap of a word; reduced motion.
- Open and close: does not apply.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes, edges and shoot: ALL PASS, pictures looked at.
Failed first and then repaired: the shadow had a gap under a notch; a code of seven letters was cut in a dialog; "20% off" was turned round right to left; Applied was too pale to read; "delivery" was broken in two.
Broken on purpose, and caught: another code under a taken one, the last day, a no that is told as `false`, the side of the notches right to left and one under the other.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
