---
slug: product-card
title: Product Card
name: GlassProductCard
file: glass-product-card.tsx
kind: content
after: card
sdk: none
---
## decided
A thing that is for sale: its picture, its price, and a button that puts it in the cart and says so. Card holds anything and knows nothing of what is on it; Item is a row; Choice Card is picked, not bought.

| Piece | Part |
| --- | --- |
| the card | `PLATE`, since a shop has them by the hundred; `GlassCard` with `SURFACE_CARD` for `variant="glass"` |
| the picture | `GlassAspectRatio`, its corners 8 px inside the card's |
| the word on it, and "Sold out" | `FROST_PILL` |
| the stars | `GlassRating`, `readOnly` |
| the price | `GlassPrice` of `glass-money.tsx`: `Intl.NumberFormat`, and `GlassCounter` once it changes |
| the button | `GlassSoftButton` (`solid`, 40 px) in `glass-ask-button.tsx`: `GlassSpinner`, the check and the words of `GlassCopyButton` |

Glass on glass: none. The soft button lies on the plate and on the glass card alike, and no card of a grid has a canvas.
Open, and decided: the name is the link and is pressed by all of the card (Item's way), so what is pressed besides lies over it. A price of whole numbers has no `.00`. An old price that is not higher than the new one is not shown. Sold out keeps the button in its place, off, or a row of cards would part. White words of 14 px stand on #1e6ef4, 4.5:1, not on #0088ff.
`glass-money.tsx` and `glass-ask-button.tsx` have no page: Shopping Cart, Coupon, Receipt and Pricing Table share them.
## page
```ts
{
    slug: 'product-card',
    group: 'components',
    title: 'Product Card',
    name: 'GlassProductCard',
    description: 'A thing that is for sale: its picture, its price, and a button that puts it in the cart and says so.',
    verb: 'Sell',
    signature: 'The button says Added; a new price rolls in.',
    hero: 'glass-product-card-basic',
    blocks: [
      {
        type: 'when',
        use: ['The things of a shop, side by side, each with a page of its own.', 'One thing that is offered beside an article, or over a picture.'],
        avoid: ['What is in the cart already: use Shopping Cart.', 'One of a few that is chosen in a form: use Choice Card.', 'A list read line by line: use Item.', 'Plans that are compared: use Pricing Table.'],
      },
      { type: 'install', item: 'product-card' },
      {
        type: 'note',
        text: 'The stars and the language of the page come from UI SDK, so Product Card needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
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
/>`,
      },
      {
        type: 'p',
        text: 'Return a Promise from `onAdd` and the button waits for it: a spinner if it takes longer than a moment, then a check, or a word that it failed. A Promise that fails is still yours to catch. It asks once however often it is pressed. Shown another product or price, it is as at first. A router\'s link goes into the title: `title={<Link to="/mug">Enamel mug</Link>}`. All of the card is pressed for it, and what you put in `children`, `actions` and `mediaAction` is pressed by itself.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-product-card-options', title: 'A choice that changes the price' },
      {
        type: 'p',
        text: 'What belongs to the thing goes in `children`. When the price changes, its digits roll to the new one.',
      },
      { type: 'demo', id: 'glass-product-card-grid', title: 'A row of them' },
      {
        type: 'p',
        text: 'Give the cards one row of a grid: all are as tall as the tallest, and their buttons stand in one line, their prices too where an old one fits beside the new one. `soldOut` says it on the picture and turns the button off.',
      },
      { type: 'demo', id: 'glass-product-card-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: '`variant="glass"` is a card of glass, for one or two over a picture. A grid keeps the plain ones.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'title', type: 'ReactNode', description: 'What it is called, and the name of the card. Give it a heading where it is one. A link in it is pressed by all of the card.' },
          { name: 'description', type: 'ReactNode', description: 'A quieter line under the name.' },
          { name: 'media', type: 'ReactNode', description: 'Its picture: a `GlassImage`, or any one element, which fills the frame.' },
          { name: 'ratio', type: 'number | string', default: '1', description: 'The shape of the frame: the width for each 1 of height, or `"4 / 5"`.' },
          { name: 'price', type: 'number | null', description: 'What it costs, in whole units of the currency (24.5). `null` is not known yet, a dash.' },
          { name: 'originalPrice', type: 'number | null', description: 'What it cost before, struck through. Shown only where it is more than `price`.' },
          { name: 'currency', type: 'string', default: "'USD'", description: 'The currency, by its code of three letters.' },
          { name: 'format', type: 'Intl.NumberFormatOptions', description: 'How the price is written. By default a whole number has nothing behind it: $24, and $24.50.' },
          { name: 'rating', type: 'number | null', description: 'How good people find it, out of 5.' },
          { name: 'ratingCount', type: 'number', description: 'How many of them there are, beside the figure. Left out, only the stars are there.' },
          { name: 'badge', type: 'ReactNode', description: 'A word on the picture: "New", "−25%".' },
          { name: 'mediaAction', type: 'ReactNode', description: 'On the other corner of the picture: a `GlassToggle` that keeps it for later.' },
          { name: 'children', type: 'ReactNode', description: 'Under the words: the colours it comes in, a line about delivery.' },
          { name: 'onAdd', type: '(event) => unknown', description: 'Runs when it is put in the cart. Return a Promise and the button waits for it. Without it there is no button.' },
          { name: 'soldOut', type: 'boolean', default: 'false', description: 'There is none left: the picture says it, and the button is off.' },
          { name: 'actions', type: 'ReactNode', description: 'A button of yours in place of that one.' },
          { name: 'href', type: 'string', description: 'Where the card leads. With `target` and `rel`.' },
          { name: 'variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain` is a plate, for many. `glass` is a card of glass, for one over a picture.' },
          { name: 'addLabel', type: 'string', default: "'Add to cart'", description: 'What the button says.' },
          { name: 'pendingLabel', type: 'string', default: "'Adding'", description: 'What it says while a Promise runs.' },
          { name: 'successLabel', type: 'string', default: "'Added'", description: 'What it says once it is in the cart.' },
          { name: 'errorLabel', type: 'string', default: "'Not added'", description: 'What it says when that failed.' },
          { name: 'soldOutLabel', type: 'string', default: "'Sold out'", description: 'What stands on the picture when there is none left.' },
          { name: 'originalPriceLabel', type: 'string', default: "'Was'", description: 'What a screen reader says before the old price.' },
          { name: 'emptyLabel', type: 'string', default: "'No price yet'", description: 'What it says where the price is not known.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers. By default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'On the card: its width (that of its place by default), its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'An article with the name of the thing. The button is named after it too: "Add to cart Enamel mug".',
          'Tab goes to what is pressed on the picture, to the name, with the ring round the whole card, to what is pressed under it, and to the button.',
          'Adding, Added and Not added are announced once. The focus stays on the button.',
          'A button that is off keeps the focus and says that it is off (`aria-disabled`).',
          'The old price is said as "Was $32", not only struck through.',
          'With reduced motion the new price is simply there.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'product-card', title: 'GlassProductCard', description: 'Sell: a thing that is for sale, with its picture, its price and a button that puts it in the cart and says so.', entries: [liquid('glass-product-card.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'product-card', text: 'Product Card: a thing that is for sale. Its button puts it in the cart and says so, and a new price rolls in.' },
```
## task
Show the products of my shop as cards with a picture, a price and a button that adds them to the cart.
## also
shop card|store item|product tile|ecommerce card|item for sale|add to cart|product grid
## skill
| Sell | a thing for sale, with its price and Add to cart | `GlassProductCard` | `product-card` |
## imports
| `GlassProductCard` | `glass-product-card` | `title`, `media`, `price`, `originalPrice`, `currency`, `href`, `onAdd`, `soldOut`, `badge`, `rating`, `mediaAction`, `variant` |
## agents
- `glass-product-card.tsx` (sell): hand-written, on `PLATE`, or a GlassCard with `variant="glass"`. The name's link is spread over the card (`after:`, `z-1`), so whatever is pressed besides is `z-2`. `glass-money.tsx` writes money for every shop component (`useMoney`, `GlassAmount`, `GlassPrice`): an amount is plain text until it changes, since the drums of one are a dozen elements for each digit; the old price may not be taller than the price, or prices beside each other leave their line. `glass-ask-button.tsx` is the soft button that waits for an answer and says what came of it, for all of them too: its words come by context, or GlassSwap would build them anew; its name stays, and the status says what happened; `of` is what it is asked for, and with another one it is as at first. White words of 14 px stand on #1e6ef4, not on #0088ff.
## index
export { GlassProductCard, type GlassProductCardProps } from './glass-product-card'
## shared
- `glass-rating.tsx`: an optional `locale`, given to `usePageLocale`, so that the stars speak the language of the price. Rating's page gets the row `{ name: 'locale', type: 'string', description: 'The language of the figures. By default the page\'s (`<html lang>`).' }`.
- For the lead to decide: `softButton` in `glass-parts.tsx` gives a solid button the darker blue up to 32 px; at 40 px its words are 14 px too. `size === 'sm' || size === 'md'` → `size !== 'xl'` would let `glass-ask-button`'s users drop their own `bg-[#1e6ef4]!`.
## edges
- Pointer: a press on the picture, on the button, on what is inside; twice while it is busy; a finger: tested.
- Keyboard: Tab to the name and to the button, Enter twice while busy; the ring round the card, and none after a press; the focus stays when it is added, fails or is sold out.
- Values: a price of null, NaN, 0, below 0, a billion; an old price below the new one; no currency yet, yen; German.
- Answers: at once, before and after 200 ms, a failure (the page still hears of it), asked again at once, the card gone in the middle.
- Data: sixty at 320 px, nothing but a name, very long names in German and Arabic, 123,456,789.99 rupiah.
- In a form it sends nothing. A parent that renders again while it is busy.
- Where it stands: the nine places and eight looks of `edges.cjs`; in a dialog (Escape stays the dialog's); in a row, with prices and buttons in one line.
- Glass and theme: light, dark, no WebGL2, `variant="glass"` over colour; looked at.
- React and the server: `edges.cjs`; id, style, data and class arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (43 lines). edges: ALL PASS. shoot: ALL PASS for the four demos, pictures looked at.
Failed first and then repaired: "Added" stayed beside another product, and a late answer landed there; "(0)" beside a rating nobody had counted; the stars kept the page's language; a price with an old one beside it stood 1 px higher than its neighbour; the link of the name was too small for a finger.
Broken on purpose, and caught: what lies over the link, the button that is off, the second press while busy, the wait before the spinner.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
