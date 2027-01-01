<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassProductCard

> A thing that is for sale: its picture, its price, and a button that puts it in the cart and says so.

```tsx
'use client'

import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon } from '@hugeicons/core-free-icons'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'

/** A flat picture where you would have a photo. */
const mug = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#f3c9a5" d="M0 0h200v200H0z"/><path fill="#e8b48a" d="M0 138h200v62H0z"/><ellipse cx="98" cy="152" rx="56" ry="8" fill="#c98f66"/><path fill="none" stroke="#1f5f7a" stroke-width="11" d="M134 84h10a18 18 0 0 1 0 42h-12"/><path fill="#2b7a99" d="M54 62h84v74a16 16 0 0 1-16 16H70a16 16 0 0 1-16-16z"/><ellipse cx="96" cy="62" rx="42" ry="9" fill="#174a60"/><path fill="#fdf6ea" d="M54 96h84v14H54z"/></svg>',
)}`

// Press Add to cart: the button waits for the shop and then says Added, with a check. Anywhere else the
// card is the link of its name. The heart keeps it for later, and the price from before is struck through.
export default function Demo() {
  const [kept, setKept] = useState(false)
  return (
    <GlassProductCard
      title="Enamel mug"
      description="Sea blue, 350 ml"
      href="#enamel-mug"
      media={<GlassImage src={mug} alt="A blue mug with a white stripe" placeholder="#f3c9a5" />}
      mediaAction={
        <GlassToggle size="sm" tone="red" icon={<HugeiconsIcon icon={FavouriteIcon} />} aria-label="Keep for later" pressed={kept} onPressedChange={setKept} />
      }
      badge="New"
      price={24}
      originalPrice={32}
      currency="EUR"
      rating={4.6}
      ratingCount={128}
      onAdd={() => new Promise((resolve) => setTimeout(resolve, 900))}
      className="max-w-64"
    />
  )
}
```

**Use it for**

- The things of a shop, side by side, each with a page of its own.
- One thing that is offered beside an article, or over a picture.

**Not for**

- What is in the cart already: use Shopping Cart.
- One of a few that is chosen in a form: use Choice Card.
- A list read line by line: use Item.
- Plans that are compared: use Pricing Table.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/product-card.json
```

The code on this page also uses Toggle and Hugeicons:

```bash
npm install @hugeicons/core-free-icons @hugeicons/react
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toggle.json
```

> The stars and the language of the page come from UI SDK, so Product Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

```tsx
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

<GlassProductCard
  title="Enamel mug"
  description="Sea blue"
  href="/shop/enamel-mug"
  media={<GlassImage src="/mug.jpg" alt="" />}
  price={24}
  originalPrice={32}
  currency="EUR"
  onAdd={() => addToCart('mug')}
/>
```

Return a Promise from `onAdd` and the button waits for it: a spinner if it takes longer than a moment, then a check, or a word that it failed. A Promise that fails is still yours to catch. It asks once however often it is pressed. Shown another product or price, it is as at first. A router's link goes into the title: `title={<Link to="/mug">Enamel mug</Link>}`. All of the card is pressed for it, and what you put in `children`, `actions` and `mediaAction` is pressed by itself.

## Examples

### A choice that changes the price

```tsx
'use client'

import { useState } from 'react'

import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'

const sizes = [
  { id: 's', name: '20 l', price: 68, scale: 0.8 },
  { id: 'm', name: '32 l', price: 84, scale: 1 },
  { id: 'l', name: '45 l', price: 112, scale: 1.16 },
]

/** A flat picture where you would have a photo. */
const pack = (scale: number) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#cfe3d6" d="M0 0h200v200H0z"/><path fill="#b7d3c1" d="M0 150h200v50H0z"/><g transform="translate(100 166) scale(${scale}) translate(-100 -166)"><path fill="none" stroke="#1d4a3a" stroke-width="7" d="M84 62V50a16 16 0 0 1 32 0v12"/><path fill="#2f7d5f" d="M62 86a30 30 0 0 1 30-30h16a30 30 0 0 1 30 30v68a12 12 0 0 1-12 12H74a12 12 0 0 1-12-12z"/><path fill="#1d4a3a" d="M74 116h52v38H74z"/><path fill="#f2b544" d="M74 116h52v7H74zm20 10h12v10H94z"/></g></svg>`,
  )}`

// Choose another size: the price rolls to it, and the picture and the line under the name change with it. What
// stands under the words is yours, and keeps its own press.
export default function Demo() {
  const [size, setSize] = useState(sizes[1])
  return (
    <GlassProductCard
      title="Ridge backpack"
      description={`${size.name}, moss green`}
      media={<img src={pack(size.scale)} alt={`A green backpack of ${size.name}`} />}
      price={size.price}
      onAdd={() => {}}
      className="max-w-64"
    >
      <GlassChipGroup aria-label="Size">
        {sizes.map((one) => (
          <GlassChip key={one.id} pressed={one === size} onPressedChange={() => setSize(one)}>
            {one.name}
          </GlassChip>
        ))}
      </GlassChipGroup>
    </GlassProductCard>
  )
}
```

This example also uses Chip:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

What belongs to the thing goes in `children`. When the price changes, its digits roll to the new one.

### A row of them

```tsx
'use client'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'

/** Flat pictures where you would have photos. */
const draw = (ground: string, shapes: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="${ground}" d="M0 0h200v200H0z"/>${shapes}</svg>`)}`

const products = [
  { id: 'lamp', title: 'Reading lamp', description: 'Brass and linen', price: 89, src: draw('#e6dcf2', '<path fill="#5b3f86" d="M66 60h68l18 50H48z"/><path fill="#c9a24b" d="M96 110h8v42h-8zm-24 42h56v9H72z"/>'), alt: 'A lamp with a purple shade' },
  { id: 'bowl', title: 'Salad bowl', description: 'Olive wood, 26 cm', price: 42, originalPrice: 56, badge: '−25%', src: draw('#f4dcc4', '<path fill="#8a5a34" d="M36 88h128a64 58 0 0 1-128 0z"/><path fill="#6f4526" d="M36 88h128v8H36z"/><circle cx="82" cy="80" r="15" fill="#5fa35a"/><circle cx="112" cy="76" r="18" fill="#7cbc6c"/>'), alt: 'A wooden bowl with leaves in it' },
  { id: 'radio', title: 'Kitchen radio', description: 'Runs for thirty hours', price: 129.5, src: draw('#cde0ee', '<path fill="none" stroke="#33475b" stroke-width="5" d="m132 70 22-34"/><rect x="38" y="70" width="124" height="78" rx="16" fill="#e4573d"/><circle cx="78" cy="109" r="24" fill="#fdf6ea"/><path fill="#fdf6ea" d="M116 92h32v8h-32zm0 16h32v8h-32z"/>'), alt: 'A small red radio', soldOut: true },
]

// Three in a row are as tall as the tallest of them, so their prices and buttons stand in one line. The
// last one is sold out: its picture says it, and its button cannot be pressed.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
      {products.map(({ id, src, alt, ...product }) => (
        <li key={id} className="flex">
          <GlassProductCard {...product} href={`#${id}`} media={<GlassImage src={src} alt={alt} />} onAdd={() => {}} />
        </li>
      ))}
    </ul>
  )
}
```

Give the cards one row of a grid: all are as tall as the tallest, and their buttons stand in one line, their prices too where an old one fits beside the new one. `soldOut` says it on the picture and turns the button off.

### Over a picture

```tsx
'use client'

import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'

/** A flat picture where you would have a photo. */
const tent = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path fill="#24406b" d="M0 0h320v200H0z"/><circle cx="254" cy="46" r="17" fill="#fbe9b7"/><path fill="#1a3054" d="m0 138 70-62 56 44 60-66 134 96v50H0z"/><path fill="#12233f" d="M0 156h320v44H0z"/><path fill="#f08a4b" d="m160 72 76 100H84z"/><path fill="#c9602a" d="m160 72 24 100h-48z"/><path fill="#fbe9b7" d="m160 104 14 68h-28z"/></svg>',
)}`

// Over a picture of yours the card is glass: it takes the colours that lie behind it, and its words stay
// readable on them.
export default function Demo() {
  return (
    <div className="relative flex w-full max-w-xl justify-center overflow-clip rounded-[20px] bg-[#f2c14e] py-8">
      <span aria-hidden className="absolute -start-10 top-10 size-56 rounded-full bg-[#e4573d]" />
      <span aria-hidden className="absolute -end-8 -bottom-12 size-64 rounded-full bg-[#2b7a99]" />
      <span aria-hidden className="absolute end-1/4 -top-10 size-32 rounded-full bg-[#5b3f86]" />
      <GlassProductCard
        variant="glass"
        title="Two-person tent"
        description="1.9 kg, up in four minutes"
        media={<GlassImage src={tent} alt="An orange tent at night, under the moon" placeholder="#24406b" />}
        ratio={8 / 5}
        price={249}
        rating={4.8}
        ratingCount={62}
        onAdd={() => {}}
        className="mx-4 max-w-72"
      />
    </div>
  )
}
```

`variant="glass"` is a card of glass, for one or two over a picture. A grid keeps the plain ones.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | — | What it is called, and the name of the card. Give it a heading where it is one. A link in it is pressed by all of the card. |
| `description` | `ReactNode` | — | A quieter line under the name. |
| `media` | `ReactNode` | — | Its picture: a `GlassImage`, or any one element, which fills the frame. |
| `ratio` | `number \| string` | `1` | The shape of the frame: the width for each 1 of height, or `"4 / 5"`. |
| `price` | `number \| null` | — | What it costs, in whole units of the currency (24.5). `null` is not known yet, a dash. |
| `originalPrice` | `number \| null` | — | What it cost before, struck through. Shown only where it is more than `price`. |
| `currency` | `string` | `'USD'` | The currency, by its code of three letters. |
| `format` | `Intl.NumberFormatOptions` | — | How the price is written. By default a whole number has nothing behind it: $24, and $24.50. |
| `rating` | `number \| null` | — | How good people find it, out of 5. |
| `ratingCount` | `number` | — | How many of them there are, beside the figure. Left out, only the stars are there. |
| `ratingLabel, countLabel` | `(value, max) => string, (count) => string` | — | What a screen reader says for the stars and the count, for a page that is not in English. |
| `badge` | `ReactNode` | — | A word on the picture: "New", "−25%". |
| `mediaAction` | `ReactNode` | — | On the other corner of the picture: a `GlassToggle` that keeps it for later. |
| `children` | `ReactNode` | — | Under the words: the colours it comes in, a line about delivery. |
| `onAdd` | `(event) => unknown` | — | Runs when it is put in the cart. Return a Promise and the button waits for it. Without it there is no button. |
| `soldOut` | `boolean` | `false` | There is none left: the picture says it, and the button is off. |
| `actions` | `ReactNode` | — | A button of yours in place of that one. |
| `href` | `string` | — | Where the card leads. With `target` and `rel`. |
| `variant` | `'plain' \| 'glass'` | `'plain'` | `plain` is a plate, for many. `glass` is a card of glass, for one over a picture. |
| `addLabel` | `string` | `'Add to cart'` | What the button says. |
| `pendingLabel` | `string` | `'Adding'` | What it says while a Promise runs. |
| `successLabel` | `string` | `'Added'` | What it says once it is in the cart. |
| `errorLabel` | `string` | `'Not added'` | What it says when that failed. |
| `soldOutLabel` | `string` | `'Sold out'` | What stands on the picture when there is none left. |
| `originalPriceLabel` | `string` | `'Was'` | What a screen reader says before the old price. |
| `emptyLabel` | `string` | `'No price yet'` | What it says where the price is not known. |
| `locale` | `string` | — | The language of the numbers. By default the page's (`<html lang>`). |
| `className` | `string` | — | On the card: its width (that of its place by default), its corners. |

## Accessibility

- An article with the name of the thing. The button is named after it too: "Add to cart Enamel mug".
- Tab goes to what is pressed on the picture, to the name, with the ring round the whole card, to what is pressed under it, and to the button.
- Adding, Added and Not added are announced once. The focus stays on the button.
- A button that is off keeps the focus and says that it is off (`aria-disabled`).
- The old price is said as "Was $32", not only struck through.
- With reduced motion the new price is simply there.

Source: https://liquidglasskit.vercel.app/docs/product-card
