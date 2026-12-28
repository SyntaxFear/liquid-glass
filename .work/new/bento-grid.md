---
slug: bento-grid
title: Bento Grid
name: GlassBentoGrid
file: glass-bento-grid.tsx
kind: content
after: spotlight-card
sdk: none
---
## decided
A board of tiles of different sizes. Stat's group is one row of figures; Masonry Grid is things of one width and any height; here the sizes are said.

| Piece | Part |
| --- | --- |
| a tile, plain | `GlassPanel` |
| a tile over a picture | `GlassCard` with `SURFACE_CARD`, at the panel's 20 px corners; the variants are named as Choice Card's |
| title, description, media | Choice Card's props, and `QUIET` for the description |
| the columns | a container query, as in Stat |

Open, and decided: with two columns no gap is left, for nobody sees that board while they make theirs: a tile beside a gap gets wider, one above a gap taller. So it is with `columns={2}`. With three or four the picture is the maker's, and a gap may be meant. That is worked out from the tiles in the page and not from `children`, so a tile may stand in a component of the user's or come later; the server's page and the first paint are the same but for the gap. `media` in a phone's one column keeps two rows, words take one. A tile has no press of its own: a link in its title with `after:absolute after:inset-0` covers it.
## page
```ts
{
    slug: 'bento-grid',
    group: 'components',
    title: 'Bento Grid',
    name: 'GlassBentoGrid',
    description: 'A board of tiles of different sizes that close up without a gap, on a phone too.',
    verb: 'Pack',
    signature: 'Every tile has its size, and where the room gets narrow the last ones stretch to fill it.',
    hero: 'glass-bento-grid-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What a product can do, with the main thing larger than the rest.',
          'A dashboard of a few different things: a picture, a figure, a chart.',
        ],
        avoid: [
          'Many things of one kind: use a List, a Table or Masonry Grid.',
          'Steps, or anything with an order: a later tile may stand before an earlier one.',
          'A row of figures: use a Stat group.',
        ],
      },
      { type: 'install', item: 'bento-grid' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'

<GlassBentoGrid columns={4}>
  <GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src="/house.jpg" alt="" />} />
  <GlassBentoTile title={<h3>Tonight</h3>}>…</GlassBentoTile>
  <GlassBentoTile title={<h3>Rating</h3>}>…</GlassBentoTile>
  <GlassBentoTile across={2} title={<h3>Bookings</h3>}>…</GlassBentoTile>
</GlassBentoGrid>`,
      },
      {
        type: 'p',
        text: 'The columns go by the room the board has, not by the window: `columns` where there is enough, two from 420 px on, one below. With two columns a tile beside a gap stretches over it, so the board always ends in a straight line. With three or four the sizes are as you say.',
      },
      {
        type: 'p',
        text: '`media` reaches from edge to edge and takes the room the words leave; an `img` or a `video` in it is cut to fit. Without a title or a description the tile is yours: put anything in it. A tile gets taller with what is in it, and its row with it.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-bento-grid-glass', title: 'Over a picture' },
      {
        type: 'p',
        text: 'With `variant="glass"` the tiles are GlassCards. `rowHeight` is the least height of a row.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'GlassBentoGrid columns', type: '2 | 3 | 4', default: '4', description: 'The columns where there is room for them: two from 420 px on, three from 560, four from 640.' },
          { name: 'GlassBentoGrid rowHeight', type: 'number', default: '176', description: 'The least height of a row, in px.' },
          { name: 'GlassBentoGrid variant', type: "'plain' | 'glass'", default: "'plain'", description: '`plain` tiles are GlassPanels; `glass` ones are GlassCards, for over a picture.' },
          { name: 'GlassBentoGrid className', type: 'string', description: 'On the board: its `gap-*`, its width.' },
          { name: 'GlassBentoTile across', type: '1 | 2 | 3 | 4', default: '1', description: 'How many columns wide, as far as there are so many.' },
          { name: 'GlassBentoTile down', type: '1 | 2 | 3', default: '1', description: 'How many rows high; two at most where a board of three or four columns is narrow, and in one column only for a picture.' },
          { name: 'GlassBentoTile title', type: 'ReactNode', description: 'What the tile is about. Give it a heading where it is one.' },
          { name: 'GlassBentoTile description', type: 'ReactNode', description: 'What the title cannot say.' },
          { name: 'GlassBentoTile media', type: 'ReactNode', description: 'A picture over the words, from edge to edge.' },
          { name: 'GlassBentoTile children', type: 'ReactNode', description: 'Anything more, under the words.' },
          { name: 'GlassBentoTile className', type: 'string', description: 'On the tile: its room at the edges, its corners.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'Tab and a screen reader go through the tiles in the order you write them, also where a later one has moved up into a gap: let the order carry no meaning.',
          'Give the titles a heading of the right level, so that one can go from tile to tile.',
          'Nothing moves, so there is nothing to reduce.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'bento-grid', title: 'GlassBentoGrid', description: 'Bento Grid: a board of tiles of different sizes that close up without a gap, by the room it has.', entries: [liquid('glass-bento-grid.tsx')] },
```
## change
```ts
{ kind: 'new', page: 'bento-grid', text: 'Bento Grid: a board of tiles of different sizes that close up without a gap, on a phone too.' },
```
## task
Show what our product can do as a board of tiles, with the main feature twice as large as the rest.
## also
bento|bento box|bento layout|feature grid|tile grid|widget board
## skill
| Bento Grid | a few different things, the main one larger | `GlassBentoGrid`, `GlassBentoTile` | `bento-grid` |
## imports
| `GlassBentoGrid`, `GlassBentoTile` | `glass-bento-grid` | `columns`, `rowHeight`, `variant`; `across`, `down`, `title`, `description`, `media` |
## agents
- `glass-bento-grid.tsx` (bento-grid): the breakpoints are the board's own (a container query), three times over: `COLUMNS`, `PLACE` and the page's text say the same px. With two columns `fit` lays the tiles as the browser does (`dense`) and gives what stays empty to a neighbour, in `--glass-fit-across` and `-down`, which no class and no `style` of React's writes. It reads `data-across` and `data-down` from the page, never `children`.
## index
export { GlassBentoGrid, GlassBentoTile, type GlassBentoGridProps, type GlassBentoTileProps } from './glass-bento-grid'
## shared
none
## edges
- Value: it has none and stands in no form. `across` more than there are columns, `rowHeight` NaN.
- Data: no tile, one empty tile, forty; long words, much text, Arabic; tiles that come and go; a tile in a component of its own.
- Pointer and keyboard: it has no press of its own; what is in a tile is reached in the order it is written.
- Open and close: does not apply, nothing opens.
- Where it stands: the nine places and eight looks of `edges.cjs`; four, three, two and one columns; narrow in a wide window; ten shapes and sixty boards at random with two columns, none with a gap; right to left.
- Glass and theme: light, dark, both variants, no WebGL2, a phone; pictures looked at.
- Motion: does not apply, nothing moves.
- React and the server: `edges.cjs`; id, style, data, class and ref arrive on the board and on a tile.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (27 lines). edges: ALL PASS; a board without any tile is 0 px high, as a layout should be, so the scene `Empty` begins with a board of one empty tile. shoot: ALL PASS for both demos, pictures looked at.
Seen in the pictures and changed: on a phone a tall tile with words alone was half empty.
Broken on purpose, and caught: gaps given to the tile above, tiles that change, tiles that move up, a stretch taken back, the least height of a picture, the rows on a phone.
Not tried, for it cannot be here: Safari, Firefox, a real phone.
