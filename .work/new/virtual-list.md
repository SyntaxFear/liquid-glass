---
slug: virtual-list
title: Virtual List
name: GlassVirtualList
file: glass-virtual-list.tsx
kind: lists
after: item
sdk: ScrollArea
---
## decided
A list of any length of which only the rows in sight are in the page. Item's group draws all of them; Data Table turns pages; this one goes on.

| Piece | Part |
| --- | --- |
| the pane | `GlassPanel`, one, however many rows |
| the scrolling, the bar, the fading edges | `GlassScrollArea` |
| a row | yours: a `GlassItem`, with a group's corners and hairlines, or anything |
| none | `GlassEmptyState size="sm"` |
| more on their way | `GlassSpinner` |
| which rows, and where each stands | `glass-rows.ts`, new, for JSON Viewer too |

Left open and decided: heights are measured, never asked for; a guess is only for the bar. A list of a hundred is no case for it, and the page says so. No sticky headings and no choosing: that is Listbox and Table. It has no motion of its own, so reduced motion changes nothing; going to a row is at once, since rows on the way are not in the page. Phone: the same, under the finger. No WebGL2: a frosted pane.
## page
```ts
{
    slug: 'virtual-list',
    group: 'components',
    title: 'Virtual List',
    name: 'GlassVirtualList',
    description: 'A list of thousands, as quick as one of ten: only the rows that are seen are in the page. Rows of any height, more loaded as the end comes near.',
    verb: 'Skim',
    signature: 'A hundred thousand rows, and a dozen of them in the page.',
    hero: 'glass-virtual-list-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A list of thousands: people, files, messages, a log.',
          'One that goes on: more is loaded as the end comes near.',
        ],
        avoid: [
          'Some hundreds of rows: use Item\'s group, which the browser can search and print.',
          'Columns to sort and to turn the pages of: use Data Table.',
          'Choosing one of them: use Listbox.',
        ],
      },
      { type: 'install', item: 'virtual-list' },
      {
        type: 'note',
        text: 'The scrolling comes from UI SDK, so Virtual List needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

const orders = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i + 1}`, number: `#${i + 1}` }))

<GlassVirtualList aria-label="Orders" items={orders} itemKey={(order) => order.id} className="h-96">
  {(order) => <GlassItem title={order.name} meta={order.number} />}
</GlassVirtualList>

// To a row, by its place:
const [list] = useState(createVirtualListController)

<GlassVirtualList aria-label="Orders" controller={list} items={orders}>{(order) => <GlassItem title={order.name} />}</GlassVirtualList>
<GlassSoftButton onClick={() => list.scrollTo(4999, { align: 'center' })}>To number 5000</GlassSoftButton>`,
      },
      {
        type: 'p',
        text: 'A row may be as high as it likes, and may grow. Each is measured once it is in the page; until then it counts as `estimatedSize`, so that the bar is about right from the start. What one is looking at stays where it is while rows above it find their height, come or go.',
      },
      {
        type: 'p',
        text: 'A row that is scrolled away is taken out of the page, and what it kept to itself is gone with it. Keep what was typed, opened or chosen beside your items. The browser\'s own search, a print and "select all" find only the rows that are in the page.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-virtual-list-more', title: 'More as one goes on' },
      {
        type: 'p',
        text: 'Return a promise from `onReachEnd` and a spinner turns until it settles; meanwhile it is not asked again. Leave the prop out once there are no more. If the promise fails, it is asked again when one has gone away from the end and come back.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'items', type: 'T[]', required: true, description: 'All of them, in order. A million is fine.' },
          { name: 'children', type: '(item: T, index: number) => ReactNode', required: true, description: 'Draws a row. It is called only for those that are in the page.' },
          { name: 'rowProps', type: '(item, index) => li props', description: 'Native props for the `<li>` a row stands in: a `role` where the list has one of yours, a `data-*`.' },
          { name: 'itemKey', type: '(item: T, index: number) => string | number', description: 'What an item is known by, one of its own. By default its place, which is right for a list that only grows at its end.' },
          { name: 'estimatedSize', type: 'number', default: '48', description: 'About how high a row is, in px, until it has been drawn.' },
          { name: 'onReachEnd', type: '() => void | Promise<unknown>', description: 'Runs when the end comes near, to load more. With a promise a spinner turns until it settles.' },
          { name: 'controller', type: 'GlassVirtualListController', description: 'From `createVirtualListController()`. `scrollTo(index, { align })` brings a row into sight: `nearest` (default), `start`, `center` or `end`.' },
          { name: 'variant', type: '\'panel\' | \'bare\'', default: '\'panel\'', description: '`bare` has nothing under it, for a card or a panel of your own.' },
          { name: 'edges', type: '\'fade\' | \'blur\' | \'line\' | \'none\'', default: '\'fade\'', description: 'How a side with more to show looks, as in Scroll Area.' },
          { name: 'empty', type: 'ReactNode', default: '\'Nothing here\'', description: 'Shown while there are none: words, or an element of yours.' },
          { name: 'loadingLabel', type: 'string', default: '\'Loading more\'', description: 'What a screen reader hears while more is on its way.' },
          { name: 'className', type: 'string', description: 'On the pane: its size (`h-96`; by default as high as its rows, up to 24rem), its corners.' },
          { name: 'contentClassName', type: 'string', description: 'On what is scrolled: its room, 6 px round the rows by default.' },
          { name: 'ref', type: 'Ref<HTMLUListElement>', description: 'The list itself.' },
          { name: '…', type: 'ul props', description: 'Every other native prop goes to the list: `aria-label`, `id`, `data-*`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It is a list, and each row says which of how many it is, also those that are not in the page. While there may be more it says that the number is not known.',
          'The row with the focus stays in the page wherever one scrolls to, and Tab goes on from it.',
          'If that row is taken out of `items`, the one in its place has the focus.',
          'Where no row has anything to press, the list itself takes the focus, for the arrow keys.',
          'Without WebGL2 the pane is a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'virtual-list',
    title: 'GlassVirtualList',
    description: 'Skim: a list of thousands of which only the rows in sight are in the page, each as high as it is, with more loaded as the end comes near, on one pane of glass. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-virtual-list.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'virtual-list', text: 'Virtual List: a list of thousands, as quick as one of ten, with more loaded as the end comes near.' },
```
## task
Show our 40,000 customers in one list that scrolls smoothly, and load the next ones as I get to the end.
## also
infinite scroll|infinite list|windowing|virtualized list|long list|feed|log
## skill
| Skim | A list of thousands, or one that goes on | `GlassVirtualList` | `virtual-list` |
## imports
| `GlassVirtualList` | `glass-virtual-list` | `items`, `children` (`(item, index) =>`), `itemKey`, `estimatedSize`, `onReachEnd`, `controller` (`createVirtualListController`), `empty`, `variant` |
## agents
- `glass-virtual-list.tsx` (skim): the drawing; `glass-rows.ts` holds which rows are drawn and where they stand, outside React. Heights are measured in a layout effect, before the paint, and `change` puts the scroll so that the row at the top edge stays: no height or `scrollTop` is written anywhere else. Past `TALLEST` px the box is shorter than its rows and `shift` is the difference. The row with the focus is always drawn, and its two neighbours, so that Tab goes on.
## index
export { createVirtualListController, GlassVirtualList, type GlassVirtualListController, type GlassVirtualListProps } from './glass-virtual-list'
## shared
`glass-item.tsx` and `glass-parts.tsx`: the context that a GlassItemGroup gives its rows moves to `glass-parts.tsx` as `ItemGroup`, with a flag `inRows`, so that Items in this list have the same corners and hairlines as in a group. `HAIRLINE` has five rules more, all under `data-glass-item-line`, which only this list writes. Nothing changes for a GlassItemGroup or an Item alone.
## edges
- The value: it has none. `scrollTo` with `NaN`, below and past the ends.
- Data: none, two, 300, 5000, two million; come in above, go above, turned round, cut to five, emptied and filled; rows of 40 to 140 px, one that grows above, one at the end; long words, Arabic.
- In a form: no field.
- Pointer and finger: the wheel at 700 px a turn uncovers nothing; the bar to its end and its middle; a press is on the row under it. The finger is the browser's own scroll.
- Keyboard: End and Home, once, over a thousand uneven rows and two million; Tab through thirty, back, from a row scrolled far away; the row with the focus taken, the last ones taken; a GlassItem deleted by its menu.
- Open and close: a dialog that opens while one goes to row 4000; a tab that is closed asks for nothing and is full once open.
- Where it stands: by machine in nine places; the room left on a card, own size, room and corners, 390 and 320 px.
- Glass and theme: by machine; one pane.
- Motion: none of its own.
- React and the server: by machine; at rest nothing is drawn again; a promise that fails, one that is late.
## results
check: PASS. consistent: CONSISTENT (both files). tsc: the 2 known errors. hooks: PASS. shoot: ALL PASS (2 demos). edges: ALL PASS. scenes: ALL PASS.
Not tried: Safari, Firefox, a real phone, a screen reader. On an iPhone a flick upwards over rows that were never drawn may stop when their height turns out another than the guess: a right `estimatedSize` avoids it.
Unsure: nothing.
