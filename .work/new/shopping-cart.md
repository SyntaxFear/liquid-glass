---
slug: shopping-cart
title: Shopping Cart
name: GlassShoppingCart
file: glass-shopping-cart.tsx
kind: content
after: product-card
sdk: Number Input
---
## decided
What somebody is about to buy: the things, how many of each, the sums, and the button that pays. Item is a row of anything and does no sums; Data Table is sorted and compared; Product Card is what is not in the cart yet.

| Piece | Part |
| --- | --- |
| the pane | `GlassPanel`, 28 px corners as a card; `bare` in a `GlassSheet` |
| a thing | `GlassItem` in a `GlassItemGroup`: the swipe, the fold, the focus that goes on |
| its picture | `GlassAspectRatio`, 56 px |
| how many | `GlassNumberInput`, `variant="soft"` (shared, see below) |
| the bin | `GlassSoftButton`, `bare`; `GlassSpinner` while your server is asked |
| the sums | `glass-sums.tsx` (Receipt has it too), `GlassAmount` of `glass-money.tsx`, whose figures roll |
| the button | `glass-ask-button.tsx`, 48 px, as at the foot of a dialog |
| empty | `GlassEmptyState`, small; it and the foot fold with Alert's `FOLD` |
| a height of yours | `GlassScrollArea` |

Glass on glass: none. One pane, whatever is in it; the number is a soft fill and a row has no canvas.
Open, and decided: the cart does the sums and keeps nothing. Amounts have both digits behind the point, or a column of them would not line up. The bin is a button in the row, not only behind a swipe or three dots: in a cart it is what people look for. What is sold out stays, says so and counts as nothing. A number that is no number of things (empty, nought, past the end) is never told to you.
## page
```ts
{
    slug: 'shopping-cart',
    group: 'components',
    title: 'Shopping Cart',
    name: 'GlassShoppingCart',
    description: 'What somebody is about to buy: the things, how many of each, and what it comes to.',
    verb: 'Check out',
    signature: 'Change a number and the sums roll; take one out and its row folds.',
    hero: 'glass-shopping-cart-basic',
    blocks: [
      {
        type: 'when',
        use: ['The cart of a shop, on its page or in a sheet beside it.', 'The summary of an order beside a payment form, only read.'],
        avoid: ['Something that is offered, not chosen yet: use Product Card.', 'The bill after it is paid: use Receipt.', 'Rows that are sorted and compared: use Data Table.'],
      },
      { type: 'install', item: 'shopping-cart' },
      {
        type: 'note',
        text: 'The number of each thing is UI SDK\'s, so Shopping Cart needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'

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
/>`,
      },
      {
        type: 'p',
        text: 'The cart does the sums and keeps nothing: the list is yours, and what is pressed is told to you. Return a Promise from `onRemove` or `onCheckout` where a server has to answer. The bin and the button wait for it and ask only once, and while the button waits nothing in the list can be changed; one that fails is still yours to catch. The total is never below nought. A row folds when your list is without it, and the focus goes on to the next.',
      },
      {
        type: 'p',
        text: 'An item has an `id`, a `title` and a `price`, and if you like a `description`, `media`, `originalPrice`, `quantity`, `min`, `max`, `href` and `soldOut`. What is sold out stays in the list, says so and counts as nothing.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-shopping-cart-sheet', title: 'Beside the page' },
      {
        type: 'p',
        text: 'In a sheet it is `variant="bare"`, since the sheet is the glass already, and `title={null}`, since the sheet has the title.',
      },
      { type: 'demo', id: 'glass-shopping-cart-code', title: 'With a code' },
      {
        type: 'p',
        text: 'What you put in it stands between the sums and the button. Each of the `adjustments` is a line before the total: an amount, one below nought for what goes off, or a word such as "Free".',
      },
      { type: 'demo', id: 'glass-shopping-cart-summary', title: 'Only read' },
      {
        type: 'p',
        text: 'Without `onQuantityChange` and `onRemove` there is nothing to press: the summary beside a payment form. Give it a height (`className="max-h-120"`) and the things scroll while the total stays.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'items', type: 'GlassShoppingCartItem[]', description: 'What is in it, in order: `id`, `title`, `price`, and `description`, `media`, `originalPrice`, `quantity`, `min`, `max`, `href`, `soldOut`. The plus button ends at `max`; a `quantity` already past it is shown and counted as it is, and is yours to lower.' },
          { name: 'onQuantityChange', type: '(id: string, quantity: number) => void', description: 'Runs with the new number of one of them. Without it the numbers are only read.' },
          { name: 'onRemove', type: '(id: string) => unknown', description: 'Runs when one is taken out. Return a Promise where a server has to answer. Without it nothing can be taken out.' },
          { name: 'adjustments', type: 'GlassShoppingCartAdjustment[]', description: 'Lines between the things and the total: `label`, `amount` (below nought for what goes off, a word, or `null` while it is not known) and `id` where two have the same words.' },
          { name: 'title', type: 'ReactNode', default: "'Cart'", description: 'Over it, and its name. `null` for none, with an `aria-label` in its place.' },
          { name: 'countLabel', type: '(count: number) => string', description: 'How many things there are, beside the title. "3 items" by default.' },
          { name: 'children', type: 'ReactNode', description: 'Between the sums and the button: a field for a code, a line about delivery.' },
          { name: 'onCheckout', type: '(event) => unknown', description: 'Runs when it is to be paid. Return a Promise and the button waits for it. Without it there is no button.' },
          { name: 'actions', type: 'ReactNode', description: 'A button of yours in place of that one: a link to the next page.' },
          { name: 'empty', type: 'ReactNode', description: 'What stands there when it is empty. By default a small empty state that says so.' },
          { name: 'currency', type: 'string', default: "'USD'", description: 'The currency, by its code of three letters.' },
          { name: 'format', type: 'Intl.NumberFormatOptions', description: 'How the amounts are written.' },
          { name: 'variant', type: "'panel' | 'bare'", default: "'panel'", description: '`panel` has a pane of its own. `bare` has nothing under it, for a sheet or a card.' },
          { name: 'labels', type: 'Partial<GlassShoppingCartLabels>', description: 'Its words, for another language: `subtotal`, `total`, `checkout`, `pending`, `success`, `error`, `remove`, `quantity`, `soldOut`, `originalPrice`, `noAmount`, `empty`.' },
          { name: 'locale', type: 'string', description: 'The language of the numbers. By default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'On the whole: its width (that of its place by default), a height the things scroll in.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'A region with the name of the title, and a list in it. Each number and each bin is named after its thing: "Quantity Enamel mug", "Remove Enamel mug".',
          'In the number the arrow keys go by one. At the least and the most it stops with a small nudge.',
          'When a thing is taken out the focus goes to the bin of the next one, and from the last one to the cart, which then says that it is empty.',
          'The new total is announced once, when it has come to rest.',
          'A finger can draw a row aside; the bin does the same for everyone.',
          'With reduced motion the figures are simply there and rows go without folding.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'shopping-cart', title: 'GlassShoppingCart', description: 'Check out: what somebody is about to buy, how many of each, and what it comes to; the sums roll and a row that is taken out folds.', entries: [liquid('glass-shopping-cart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'shopping-cart', text: 'Shopping Cart: what somebody is about to buy. Change a number and the sums roll; take one out and its row folds.' },
```
## task
Show the cart of my shop, where people change how many they want, take things out and check out.
## also
cart|basket|bag|checkout summary|order summary|minicart|line items
## skill
| Check out | what is bought, how many, and the total | `GlassShoppingCart` | `shopping-cart` |
## imports
| `GlassShoppingCart` | `glass-shopping-cart` | `items`, `onQuantityChange`, `onRemove`, `adjustments`, `onCheckout`, `currency`, `variant`, `labels`, `title` |
## agents
- `glass-shopping-cart.tsx` (check out): GlassItems on one GlassPanel; no row has a canvas. A row folds by Item's own rule: the bin calls `useGlassItemAction`, and `data-glass-item-more` on it is where the focus goes on. The number is a GlassNumberInput with `variant="soft"`; `draft` holds what is written and is no number of things (empty, past the ends) until the field is left, so your `onQuantityChange` hears only of numbers that count. `glass-sums.tsx` is the foot of a bill, for Receipt too: `sumOf` adds in ten-thousandths, or 0.1 three times would not be 0.30. The empty state and the foot are both `Folds`, so one opens as the other shuts; what cuts them cuts only up and down, because in a sheet the button stands out over the words. In a sheet give `initialFocus="content"`, or the first number has the focus and a phone its keyboard.
## index
export { GlassShoppingCart, type GlassShoppingCartProps, type GlassShoppingCartItem, type GlassShoppingCartAdjustment, type GlassShoppingCartLabels } from './glass-shopping-cart'
## shared
- `glass-input-group.tsx` and `glass-number-input.tsx`: `variant="soft"` (default `glass`), a quiet fill with no glass of its own, for the rows of a panel, as Native Select has it. Rows for their pages: `{ name: 'variant', type: "'glass' | 'soft'", default: "'glass'", description: '`soft` is a quiet fill with no glass of its own, for inside something that is glass or a panel already.' }`.
- `glass-item.tsx`: `menu` (default true; `false` leaves the three dots out where the row has buttons of its own) and the hook `useGlassItemAction`, with which such a button does what a swipe action does, so that the row folds. Row for its page: `{ name: 'menu', type: 'boolean', default: 'true', description: 'Whether there is that menu. Turn it off where the row has buttons of its own that do the same (`useGlassItemAction`).' }`. In index.ts: `useGlassItemAction` beside `GlassItem`.
- `glass-money.tsx`, `glass-ask-button.tsx`: see product-card.md.
## edges
- The value: one that refuses, one 80 ms late with five quick presses, a field left empty, nought, 2.7, 99 of 3; field and sums the same each time.
- Data: none, one, 120 at a height of its own, sold out, no price, 0.1 three times, a total that comes to nothing (not −0), two adjustments with the same words, emptied and filled again.
- Forms: nothing in it sends the form it is in.
- Pointer and finger: a press on the bin twice while the server is asked (once is told), a row drawn all the way aside, the bin under a finger.
- Keyboard: Enter on the bin, the focus on the next bin, and from the last one to the cart; the total is said once.
- Where it stands: the nine places and eight looks of `edges.cjs`; in a sheet, where its button stands 14 px in as the sheet's own do; with a height of yours the button stays in sight.
- Glass and theme: light, dark, no WebGL2, in a sheet of glass in both themes and on a phone; looked at.
- Motion: reduced motion, the fold, the sums.
- React and the server: `edges.cjs`; German money.
- Open and close: does not apply, nothing opens.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (33 lines). edges: ALL PASS. shoot: ALL PASS for the four demos, pictures looked at.
Failed first and then repaired: the bin asked a server twice; the number had no name of its own for a screen reader; the button in a sheet was cut at its round ends, and so was the hairline over a row; an empty field was a warning in the console; the hairline over the total was not there.
Broken on purpose, and caught: the guard on the second press of the bin, the draft of what is no number, where the focus goes on, the cut of the button.
Broken on purpose, and not caught: the rounding of the sums; no case was found that shows a wrong cent without it, and it stays as a guard.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader.
