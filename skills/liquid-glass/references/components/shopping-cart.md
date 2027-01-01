<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassShoppingCart

> What somebody is about to buy: the things, how many of each, and what it comes to.

```tsx
'use client'

import { useState } from 'react'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'

/** Flat pictures where you would have photos. */
const picture = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${ground}" d="M0 0h64v64H0z"/>${shapes}</svg>`)}`
const mug = picture('#f3c9a5', '<path fill="none" stroke="#1f5f7a" stroke-width="4" d="M42 27h4a6 6 0 0 1 0 12h-4"/><path fill="#2b7a99" d="M16 18h27v24a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z"/><path fill="#fdf6ea" d="M16 28h27v5H16z"/>')
const lamp = picture('#dfe6ef', '<path fill="#e4573d" d="M24 12h16l8 18H16z"/><path fill="#33415c" d="M30 30h4v18h-4zM22 48h20v4H22z"/>')
const book = picture('#d8ead9', '<path fill="#2e7d5b" d="M18 12h28v40H18z"/><path fill="#f0b429" d="M24 20h16v4H24zM24 28h10v3H24z"/>')

const first: GlassShoppingCartItem[] = [
  { id: 'mug', title: 'Enamel mug', description: 'Sea blue', media: <GlassImage src={mug} alt="" placeholder="#f3c9a5" />, price: 24, originalPrice: 32, quantity: 2 },
  { id: 'lamp', title: 'Reading lamp', description: 'Poppy red', media: <GlassImage src={lamp} alt="" placeholder="#dfe6ef" />, price: 89.5, max: 3 },
  { id: 'book', title: 'Field notebook', description: 'Lined, 96 pages', media: <GlassImage src={book} alt="" placeholder="#d8ead9" />, price: 6.8 },
]

// Change how many there are and the sums roll. The bin takes one out: its row folds, and the focus goes on
// to the next. On a phone a row can be drawn aside too. Take them all out to see it empty.
export default function Demo() {
  const [items, setItems] = useState(first)
  return (
    <GlassShoppingCart
      items={items}
      onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
      onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
      adjustments={[{ label: 'Delivery', amount: 4.5 }]}
      onCheckout={() => new Promise((resolve) => setTimeout(resolve, 1200))}
      className="max-w-sm"
    />
  )
}
```

**Use it for**

- The cart of a shop, on its page or in a sheet beside it.
- The summary of an order beside a payment form, only read.

**Not for**

- Something that is offered, not chosen yet: use Product Card.
- The bill after it is paid: use Receipt.
- Rows that are sorted and compared: use Data Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/shopping-cart.json
```

> The number of each thing is UI SDK's, so Shopping Cart needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'

const [items, setItems] = useState([
  { id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 },
  { id: 'lamp', title: 'Reading lamp', price: 89.5, quantity: 1, max: 3 },
])

<GlassShoppingCart
  items={items}
  onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
  onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
  adjustments={[{ label: 'Delivery', amount: 4.5 }]}
  onCheckout={() => pay(items)}
/>
```

The cart does the sums and keeps nothing: the list is yours, and what is pressed is told to you. Put a new number into `items` at once and tell your server after it: one that comes back only with the server's answer is taken as refused. Return a Promise from `onRemove` or `onCheckout` where a server has to answer. The bin and the button wait for it and ask only once, and while the button waits nothing in the list can be changed; one that fails is still yours to catch. The total is never below nought. A row folds when your list is without it, and the focus goes on to the next.

An item has an `id`, a `title` and a `price`, and if you like a `description`, `media`, `originalPrice`, `quantity`, `min`, `max`, `href` and `soldOut`. What is sold out stays in the list, says so and counts as nothing.

## Examples

### Beside the page

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ShoppingBag02Icon } from '@hugeicons/core-free-icons'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'

/** Flat pictures where you would have photos. */
const picture = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="${ground}" d="M0 0h64v64H0z"/>${shapes}</svg>`)}`
const pack = picture('#cfe3d6', '<path fill="#2f7a5c" d="M20 22a12 12 0 0 1 24 0v30H20z"/><path fill="#1d5540" d="M24 34h16v14H24z"/><path fill="#f0b429" d="M24 34h16v4H24z"/>')
const tent = picture('#26406b', '<path fill="#1a2d4d" d="M0 46h64v18H0z"/><path fill="#ef8a4c" d="M32 16 54 48H10z"/><path fill="#ffe9b8" d="M32 28l7 20H25z"/>')

const first: GlassShoppingCartItem[] = [
  { id: 'pack', title: 'Ridge backpack', description: '32 l, moss green', media: <GlassImage src={pack} alt="" placeholder="#cfe3d6" />, price: 84 },
  { id: 'tent', title: 'Two-person tent', description: '1.9 kg', media: <GlassImage src={tent} alt="" placeholder="#26406b" />, price: 249, soldOut: true },
]

// The cart beside the page. In a sheet it is `bare`: the sheet is the glass, and has the title. A thing that
// was sold meanwhile stays, says so and is not counted. (`initialFocus`: or the first number would have the focus,
// and a phone would bring its keyboard.)
export default function Demo() {
  const [items, setItems] = useState(first)
  return (
    <div className="flex h-60 items-center justify-center">
      <GlassSheet side="right">
        <GlassSheetTrigger size="lg" icon={<HugeiconsIcon icon={ShoppingBag02Icon} />} iconPosition="start">
          Cart
        </GlassSheetTrigger>
        <GlassSheetContent initialFocus="content">
          <GlassSheetTitle>Cart</GlassSheetTitle>
          <GlassSheetBody>
            <GlassShoppingCart
              variant="bare"
              title={null}
              aria-label="Cart"
              items={items}
              onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
              onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
              onCheckout={() => new Promise((resolve) => setTimeout(resolve, 1200))}
            />
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
```

This example also uses Sheet and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sheet.json
```

In a sheet it is `variant="bare"`, since the sheet is the glass already, and `title={null}`, since the sheet has the title.

### With a code

```tsx
'use client'

import { useState, type FormEvent } from 'react'

import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'

const first: GlassShoppingCartItem[] = [
  { id: 'beans', title: 'Coffee beans', description: 'House roast, 500 g', price: 14.5, quantity: 2 },
  { id: 'filter', title: 'Paper filters', description: 'Size 02, box of 100', price: 6, max: 5 },
]

// What stands between the sums and the button is yours: here a field for a code. Write HELLO and press
// Apply: a line comes in, and the total rolls down.
export default function Demo() {
  const [items, setItems] = useState(first)
  const [code, setCode] = useState('')
  const [taken, setTaken] = useState(false)
  const [wrong, setWrong] = useState(false)
  const things = items.reduce((sum, { price, quantity = 1 }) => sum + (price ?? 0) * quantity, 0)

  const apply = (event: FormEvent) => {
    event.preventDefault()
    const right = code.trim().toUpperCase() === 'HELLO'
    setTaken(right)
    setWrong(!right)
  }
  return (
    <GlassShoppingCart
      items={items}
      currency="EUR"
      onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
      onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
      adjustments={[{ label: 'Delivery', amount: 'Free' }, ...(taken ? [{ label: 'HELLO, 10% off', amount: -things / 10 }] : [])]}
      onCheckout={() => new Promise((resolve) => setTimeout(resolve, 1200))}
      className="max-w-sm"
    >
      <form onSubmit={apply}>
        <GlassInputGroup variant="soft" className="w-full">
          <GlassInputGroupInput aria-label="Code" placeholder="HELLO" value={code} onValueChange={(next) => (setCode(next), setWrong(false))} aria-invalid={wrong || undefined} autoComplete="off" />
          <GlassInputGroupButton type="submit">{taken ? 'Applied' : 'Apply'}</GlassInputGroupButton>
        </GlassInputGroup>
        {wrong && (
          <p role="status" className="mt-1.5 px-4 text-[13px] text-current/70">
            This code is not known.
          </p>
        )}
      </form>
    </GlassShoppingCart>
  )
}
```

What you put in it stands between the sums and the button. Each of the `adjustments` is a line before the total: an amount, one below nought for what goes off, or a word such as "Free".

### Only read

```tsx
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'

// Without `onQuantityChange` and `onRemove` it is only read: the summary beside a payment form.
export default function Demo() {
  return (
    <GlassShoppingCart
      title="Your order"
      items={[
        { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 },
        { id: 'book', title: 'Field notebook', price: 6.8, quantity: 3 },
      ]}
      adjustments={[
        { label: 'Delivery', amount: 4.5 },
        { label: 'Tax', amount: 13.68 },
      ]}
      className="max-w-sm"
    />
  )
}
```

Without `onQuantityChange` and `onRemove` there is nothing to press: the summary beside a payment form. Give it a height (`className="max-h-120"`) and the things scroll while the total stays.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GlassShoppingCartItem[]` | — | What is in it, in order: `id`, `title`, `price`, and `description`, `media`, `originalPrice`, `quantity`, `min`, `max`, `href`, `soldOut`. The plus button ends at `max`; a `quantity` already past it is shown and counted as it is, and is yours to lower. |
| `onQuantityChange` | `(id: string, quantity: number) => void` | — | Runs with the new number of one of them. Without it the numbers are only read. |
| `onRemove` | `(id: string) => unknown` | — | Runs when one is taken out. Return a Promise where a server has to answer. Without it nothing can be taken out. |
| `adjustments` | `GlassShoppingCartAdjustment[]` | — | Lines between the things and the total: `label`, `amount` (below nought for what goes off, a word, or `null` while it is not known) and `id` where two have the same words. |
| `title` | `ReactNode` | `'Cart'` | Over it, and its name. `null` for none, with an `aria-label` in its place. |
| `countLabel` | `(count: number) => string` | — | How many things there are, beside the title. "3 items" by default. |
| `children` | `ReactNode` | — | Between the sums and the button: a field for a code, a line about delivery. |
| `onCheckout` | `(event) => unknown` | — | Runs when it is to be paid. Return a Promise and the button waits for it, then says Ordered; return nothing where it goes on to a next step, and it says nothing. Without it there is no button. |
| `actions` | `ReactNode` | — | A button of yours in place of that one: a link to the next page. |
| `empty` | `ReactNode` | — | What stands there when it is empty. By default a small empty state that says so. |
| `currency` | `string` | `'USD'` | The currency, by its code of three letters. |
| `format` | `Intl.NumberFormatOptions` | — | How the amounts are written. |
| `variant` | `'panel' \| 'bare'` | `'panel'` | `panel` has a pane of its own. `bare` has nothing under it, for a sheet or a card. |
| `labels` | `Partial<GlassShoppingCartLabels>` | — | Its words, for another language: `subtotal`, `total`, `checkout`, `pending`, `success`, `error`, `remove`, `quantity`, `soldOut`, `originalPrice`, `noAmount`, `empty`. |
| `locale` | `string` | — | The language of the numbers. By default the page's (`<html lang>`). |
| `className` | `string` | — | On the whole: its width (that of its place by default), a height the things scroll in. |

## Accessibility

- A region with the name of the title, and a list in it. Each number and each bin is named after its thing: "Quantity Enamel mug", "Remove Enamel mug".
- In the number the arrow keys go by one. At the least and the most it stops with a small nudge.
- When a thing is taken out the focus goes to the bin of the next one, and from the last one to the cart, which then says that it is empty.
- The new total is announced once, when it has come to rest.
- A finger can draw a row aside; the bin does the same for everyone.
- With reduced motion the figures are simply there and rows go without folding.

Source: https://liquidglasskit.vercel.app/docs/shopping-cart
