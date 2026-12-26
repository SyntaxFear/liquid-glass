---
slug: receipt
title: Receipt
name: GlassReceipt
file: glass-receipt.tsx
kind: content
after: coupon
sdk: none
---
## decided
What was paid: the shop, each thing, the sums, and how. Shopping Cart is what somebody is about to buy, and changes; Description List has names and values and does no sums; Table compares.

| Piece | Part |
| --- | --- |
| the paper | `PLATE`'s ground and line, torn below by a mask of whole teeth |
| the number, the day | `GlassDescriptionList`, bare, with its copy button |
| the sums | `glass-sums.tsx`, Shopping Cart's |
| the code | `GlassQrCode`, small |
| the stitches | the dashed hairline of Coupon |

Glass on glass: none; nothing of it is glass.
Open, and decided: a plate and no GlassPanel, since there may be many (all the orders of a year) and glass cannot be torn. The things are a real table, for that is how amounts are read out. A total may be below nought here: money that was given back. `total` is yours to give, because the till has the last word. It slides out once, in CSS alone, with its place kept from the start; `prints={false}` for a list of many.
## page
```ts
{
    slug: 'receipt',
    group: 'components',
    title: 'Receipt',
    name: 'GlassReceipt',
    description: 'What was paid: the shop, each thing, the sums, and how.',
    verb: 'Print',
    signature: 'A sheet that slides out of its slot once, torn off below.',
    hero: 'glass-receipt-basic',
    blocks: [
      {
        type: 'when',
        use: ['After an order is paid, or in the list of past orders.', 'The bill of a table, a ride or a repair.'],
        avoid: ['What is not paid yet and can be changed: use Shopping Cart.', 'Names and values without sums: use Description List.', 'Many rows that are compared: use Table.'],
      },
      { type: 'install', item: 'receipt' },
      {
        type: 'note',
        text: 'The copy button is UI SDK\'s, so Receipt needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

<GlassReceipt
  title="North & Pine"
  details={[{ label: 'Order', value: 'NP-20417', copy: true }]}
  items={[
    { id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 },
    { id: 'lamp', title: 'Reading lamp', price: 89.5 },
  ]}
  adjustments={[{ label: 'Delivery', amount: 4.5 }]}
  payments={[{ label: 'Visa ending 4242', amount: 142 }]}
  code="https://northandpine.example/r/20417"
>
  Thank you.
</GlassReceipt>`,
      },
      {
        type: 'p',
        text: 'It does the sums. Give a `total` where your till has said what was paid: that one is then shown as it is. The amounts of `adjustments` and `payments` are numbers, below nought for what goes off, or a word such as "Free".',
      },
      {
        type: 'p',
        text: 'Dates are yours to write, in `details`: a receipt has the time of the shop and not of whoever reads it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-receipt-dialog', title: 'In a dialog' },
      {
        type: 'p',
        text: 'In a dialog, on a card or a panel it is `variant="bare"`, with no paper of its own. In a list of many, `prints={false}` has them all there at once.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'title', type: 'ReactNode', description: 'Whose it is: the name of the shop, or its logo.' },
          { name: 'description', type: 'ReactNode', description: 'Quieter lines under it: where the shop is.' },
          { name: 'details', type: 'GlassReceiptDetail[]', description: 'What tells this one from another: `label`, `value`, and `copy` for a button that copies it.' },
          { name: 'items', type: 'GlassReceiptItem[]', description: 'What was bought, in order: `id`, `title`, `price`, and `description` and `quantity`.' },
          { name: 'adjustments', type: 'GlassReceiptAmount[]', description: 'Lines between the things and the total: `label` and `amount` (below nought for what goes off, a word, or `null` while it is not known).' },
          { name: 'total', type: 'number', description: 'What it came to, where your till has said so. By default the sum of it all.' },
          { name: 'payments', type: 'GlassReceiptAmount[]', description: 'Lines under the total: how it was paid, and what was given back.' },
          { name: 'code', type: 'string', description: 'A text for a QR code at the foot: a link to this receipt.' },
          { name: 'children', type: 'ReactNode', description: 'Under all of it: a word of thanks, how to bring something back.' },
          { name: 'currency', type: 'string', default: "'USD'", description: 'The currency, by its code of three letters.' },
          { name: 'format', type: 'Intl.NumberFormatOptions', description: 'How the amounts are written.' },
          { name: 'variant', type: "'paper' | 'bare'", default: "'paper'", description: '`paper` is a sheet of its own, torn off below. `bare` has nothing under it, for a dialog, a card or a panel.' },
          { name: 'prints', type: 'boolean', default: 'true', description: 'Whether a sheet slides out of its slot as it is first shown.' },
          { name: 'labels', type: 'Partial<GlassReceiptLabels>', description: 'Its words, for another language: `subtotal`, `total`, `item`, `amount`, `noAmount`, `copy`, `code`.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers. By default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'On the whole: its width (20rem by default, never wider than its place).' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'An article with the name of the shop, and in it a table of the things: each amount is read with its thing.',
          'The sums and the payments are lists of names and values.',
          'An amount that is not known is a dash, read as "No amount".',
          'With reduced motion it fades in where it stands.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'receipt', title: 'GlassReceipt', description: 'Print: what was paid, thing by thing, with the sums and how; a sheet that slides out of its slot once, torn off below.', entries: [liquid('glass-receipt.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'receipt', text: 'Receipt: what was paid, thing by thing, with the sums, on a sheet that slides out of its slot.' },
```
## task
Show the receipt of an order that is paid: its things, the sums, how it was paid and a code to open it again.
## also
bill|invoice|order confirmation|proof of purchase|sales slip
## skill
| Print | what was paid, thing by thing | `GlassReceipt` | `receipt` |
## imports
| `GlassReceipt` | `glass-receipt` | `title`, `details`, `items`, `adjustments`, `total`, `payments`, `code`, `variant`, `prints` |
## agents
- `glass-receipt.tsx` (print): plain, no script of its own: it slides out by `starting:` alone, under a `clip-path` on the root that cuts only above, with its height there from the start. The torn edge is two masks of one tooth, repeated with `round`, so that there are only whole ones: one with PLATE's ground, one with its line, since a ring would go round the box. The sums are Shopping Cart's `glass-sums.tsx`; here a total may be below nought. Numbers go by `usePageLocale`, or the server's page would differ from the browser's.
## index
export { GlassReceipt, type GlassReceiptProps, type GlassReceiptItem, type GlassReceiptDetail, type GlassReceiptAmount, type GlassReceiptLabels } from './glass-receipt'
## shared
- `glass-sums.tsx`, `glass-money.tsx`: see shopping-cart.md and product-card.md.
## edges
- Data: lines that round, added as they are seen (three times $1.00 is $3.00), yen, a currency that is none, nothing bought, 120 things, a price that is not known or no number, half a kilo, two payments with the same words, a total of yours that is nought, one below nought, twelve digits of rupiah, words with no end.
- Forms: the copy button sends nothing.
- Where it stands: the places and looks of `edges.cjs`, 390 and 320 px, on glass, bare on glass, in a dialog on a phone, two side by side, right to left.
- Glass and theme: light, dark, glass of the other tone under it; looked at.
- Motion: on its way it is cut at its slot and keeps its place; reduced motion only fades.
- React and the server: `edges.cjs`; German money, and a language of its own.
- Open and close, keyboard: only the copy button, whose own they are.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes, edges and shoot: ALL PASS, pictures looked at.
Failed first and then repaired: how many there are was written in the server's language; "12 Harbour Street" was turned round right to left.
Broken on purpose, and caught: a total of nought, the fade of reduced motion, the language of the numbers, the cut at the slot.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
After the first reviews: each line is rounded to what can be paid and then added (`roundTo` in glass-money.tsx, Shopping Cart too), a minus stays before its figures right to left, a price is not broken inside its figures. The case of three times half a kilo failed first.
