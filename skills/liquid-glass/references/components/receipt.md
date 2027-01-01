<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassReceipt

> What was paid: the shop, each thing, the sums, and how.

```tsx
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

// It slides out of its slot once, as it is first shown. The number of the order can be copied, and the code
// at the foot opens the same receipt on a phone.
export default function Demo() {
  return (
    <GlassReceipt
      title="North & Pine"
      description="12 Harbour Street"
      details={[
        { label: 'Order', value: 'NP-20417', copy: true },
        { label: 'Date', value: '28 Dec 2026, 14:05' },
      ]}
      items={[
        { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 },
        { id: 'lamp', title: 'Reading lamp', price: 89.5 },
      ]}
      adjustments={[
        { label: 'Welcome, 10% off', amount: -13.75 },
        { label: 'Delivery', amount: 'Free' },
      ]}
      payments={[{ label: 'Visa ending 4242', amount: 123.75 }]}
      code="https://northandpine.example/r/20417"
    >
      Thank you. Anything can come back within 30 days.
    </GlassReceipt>
  )
}
```

**Use it for**

- After an order is paid, or in the list of past orders.
- The bill of a table, a ride or a repair.

**Not for**

- What is not paid yet and can be changed: use Shopping Cart.
- Names and values without sums: use Description List.
- Many rows that are compared: use Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/receipt.json
```

> The copy button is UI SDK's, so Receipt needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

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
</GlassReceipt>
```

It does the sums. Give a `total` where your till has said what was paid: that one is then shown as it is. The amounts of `adjustments` and `payments` are numbers, below nought for what goes off, or a word such as "Free".

Dates are yours to write, in `details`: a receipt has the time of the shop and not of whoever reads it.

## Examples

### In a dialog

```tsx
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

// In a dialog it is `bare`: the dialog is the sheet already. It was paid in cash, so what was given back
// stands under it.
export default function Demo() {
  return (
    <GlassDialog>
      <GlassDialogTrigger>Show the receipt</GlassDialogTrigger>
      <GlassDialogContent aria-label="Receipt">
        <GlassReceipt
          variant="bare"
          title="Café Lumen"
          details={[{ label: 'Table', value: '7' }]}
          items={[
            { id: 'coffee', title: 'Flat white', price: 4.2, quantity: 2 },
            { id: 'cake', title: 'Almond cake', price: 5.5 },
          ]}
          payments={[
            { label: 'Cash', amount: 20 },
            { label: 'Change', amount: -6.1 },
          ]}
          currency="EUR"
          className="w-full"
        />
        <GlassDialogClose>Done</GlassDialogClose>
      </GlassDialogContent>
    </GlassDialog>
  )
}
```

This example also uses Dialog:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json
```

In a dialog, on a card or a panel it is `variant="bare"`, with no paper of its own. So it is over a photo or a strong gradient: put it `bare` on a GlassCard, or on a dark page its quiet lines are hard to read. In a list of many, `prints={false}` has them all there at once.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | Whose it is: the name of the shop, or its logo. |
| `description` | `ReactNode` | — | Quieter lines under it: where the shop is. |
| `details` | `GlassReceiptDetail[]` | — | What tells this one from another: `label`, `value`, and `copy` for a button that copies it. |
| `items` | `GlassReceiptItem[]` | — | What was bought, in order: `id`, `title`, `price`, and `description` and `quantity`. |
| `adjustments` | `GlassReceiptAmount[]` | — | Lines between the things and the total: `label` and `amount` (below nought for what goes off, a word, or `null` while it is not known). |
| `total` | `number` | — | What it came to, where your till has said so. By default the sum of it all. |
| `payments` | `GlassReceiptAmount[]` | — | Lines under the total: how it was paid, and what was given back. |
| `code` | `string` | — | A text for a QR code at the foot: a link to this receipt. |
| `children` | `ReactNode` | — | Under all of it: a word of thanks, how to bring something back. |
| `currency` | `string` | `'USD'` | The currency, by its code of three letters. |
| `format` | `Intl.NumberFormatOptions` | — | How the amounts are written. |
| `variant` | `'paper' \| 'bare'` | `'paper'` | `paper` is a sheet of its own, torn off below. `bare` has nothing under it, for a dialog, a card or a panel. |
| `prints` | `boolean` | `true` | Whether a sheet slides out of its slot as it is first shown. |
| `labels` | `Partial<GlassReceiptLabels>` | — | Its words, for another language: `subtotal`, `total`, `item`, `amount`, `noAmount`, `copy`, `code`. |
| `locale` | `string` | — | The language of the numbers. By default the page's (`<html lang>`). |
| `className` | `string` | — | On the whole: its width (20rem by default, never wider than its place). |

## Accessibility

- An article with the name of the shop, and in it a table of the things: each amount is read with its thing.
- The sums and the payments are lists of names and values.
- An amount that is not known is a dash, read as "No amount".
- With reduced motion it fades in where it stands.

Source: https://liquidglasskit.vercel.app/docs/receipt
