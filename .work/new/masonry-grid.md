---
slug: masonry-grid
title: Masonry Grid
name: GlassMasonryGrid
file: glass-masonry-grid.tsx
kind: content
after: bento-grid
sdk: none
---
## decided
Things of one width and any height, in columns. In Bento Grid the sizes are said and rows are kept; here each thing is as high as it is.

| Piece | Part |
| --- | --- |
| what stands in it | the visitor's: a `GlassPanel`, a picture |
| its width | `fills` of glass-parts |
| the gap of 12 px | Choice Card's and Stat's |

It is the arrangement alone and draws no glass, as Resizable Panels does not. Open, and decided: a thing goes under the shortest column, and not down the first column and then the next (CSS `columns`), so the order goes from left to right. What grows under the hand or with the focus in it stays, and so do all others: a text that is unfolded must not jump to another column. What grows by itself (a picture that loads) may move things. Nothing is animated: things of the user's may be glass, which would have to be told of each step, and a picture that loads is no event to show.
## page
```ts
{
    slug: 'masonry-grid',
    group: 'components',
    title: 'Masonry Grid',
    name: 'GlassMasonryGrid',
    description: 'Things of one width and any height, in columns without gaps between them.',
    verb: 'Stack up',
    signature: 'Each one goes under the shortest column, and all close up when one grows.',
    hero: 'glass-masonry-grid-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Pictures of different shapes, none of them cut.',
          'Letters, notes or cards with a little or a lot in them.',
        ],
        avoid: [
          'Things that are compared, or looked for by their order: use a List or a Table.',
          'Things that are all as high as each other: a plain grid does that.',
          'A few different things whose size you choose: use Bento Grid.',
        ],
      },
      { type: 'install', item: 'masonry-grid' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

<GlassMasonryGrid>
  {letters.map((letter) => (
    <GlassPanel key={letter.id} className="p-5">{letter.text}</GlassPanel>
  ))}
</GlassMasonryGrid>`,
      },
      {
        type: 'p',
        text: 'It is the arrangement alone: what stands in it is yours. There are as many columns as fit in the room the grid has, whatever the window. Pictures that load late, a text that is unfolded and things that come or go need nothing from you. What grows under the pointer, or with the focus in it, stays in its column.',
      },
      {
        type: 'p',
        text: 'The grid writes the column and the upper margin of each thing itself: give them no margin of their own, and use `gap-*` on the grid.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-masonry-grid-pictures', title: 'Pictures, and more of them' },
      {
        type: 'p',
        text: '`columnWidth` is the least width of a column, `columns` the most there are.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'children', type: 'ReactNode', description: 'What stands in it, one element for each. Give each a `key`.' },
          { name: 'columnWidth', type: 'number', default: '220', description: 'The least width of a column, in px. They share what is left.' },
          { name: 'columns', type: 'number', description: 'The most columns there are, however much room. By default as many as fit.' },
          { name: 'className', type: 'string', description: 'On the grid: its `gap-*`, its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Tab and a screen reader go through the things in the order you write them, which is nearly the order they are seen in.',
          'Where they are a list, say so: `role="list"` on the grid and `role="listitem"` on each.',
          'Before the script of the page runs they stand in rows, in the same columns. Nothing is hidden, and nothing moves by itself.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'masonry-grid', title: 'GlassMasonryGrid', description: 'Masonry Grid: things of one width and any height, in columns without gaps between them.', entries: [liquid('glass-masonry-grid.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'masonry-grid', text: 'Masonry Grid: things of one width and any height, in columns without gaps between them.' },
```
## task
Show our guests' letters, short and long, in columns that close up without gaps.
## also
masonry|masonry layout|pinterest grid|waterfall layout|photo wall|staggered grid
## skill
| Masonry Grid | things of one width and any height | `GlassMasonryGrid` | `masonry-grid` |
## imports
| `GlassMasonryGrid` | `glass-masonry-grid` | `columns`, `columnWidth` |
## agents
- `glass-masonry-grid.tsx` (masonry-grid): plain DOM, no glass. All things stand in one row of the grid, each in its column and as far down as its `margin-top` says; the grid's height comes of itself. The columns are counted from the room, as `auto-fill` does, never from `gridTemplateColumns`, which goes on counting columns that things still stand in. Everything is read first and written after.
## index
export { GlassMasonryGrid, type GlassMasonryGridProps } from './glass-masonry-grid'
## shared
none
## edges
- Value: it has none and stands in no form. `columns` and `columnWidth` NaN, below 0, wider than the grid.
- Data: one to a thousand (one that grows: measured); long words, much text, Arabic; things that come, go, grow and load late; one that takes no part (`absolute`). None at all: 0 px high, as a layout should be, so there is no scene `Empty`.
- Pointer and keyboard: it has no press of its own; what grows or goes under the pointer or with the focus in it leaves all others in their columns.
- Open and close: opened in an accordion.
- Where it stands: the nine places and eight looks of `edges.cjs`; four, three, two and one columns, there and back; right to left.
- Glass and theme: light, dark, no WebGL2, a phone; pictures looked at.
- Motion: does not apply, nothing moves by itself.
- React and the server: `edges.cjs`; after the server's page; id, data, class and ref arrive.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (23 lines). edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at. A thousand things, one of them growing: 15 ms from the change to the next frame.
Failed first and then repaired: made narrower, the grid kept its old number of columns, for the page goes on counting the ones things stand in.
Broken on purpose, and caught: the shortest column, what stays under the hand, what stays with the focus, what goes under the hand, `columns`, a thing that takes no part.
Not tried, for it cannot be here: Safari, Firefox, a real phone.
