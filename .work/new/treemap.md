---
slug: treemap
title: Treemap
name: GlassTreemap
file: glass-treemap.tsx
kind: lists
after: chart
sdk: none
---
## decided
What a whole is made of where there are too many parts for a Donut, or parts of parts.

| Piece | Part |
| --- | --- |
| the pane that takes the size of a tile, the values, the pointer, the finger, the keys | Chart's `ReadingGlass` with `RIM`, `useReading` |
| going over to new numbers, coming in from the first on | Chart's `useMoves`, a track a tile |
| colours, writing of numbers and shares, the empty state, the table | Chart's own (`usePercent` was Funnel Chart's) |
| where the tiles are | rows along the short side of what is left, as near to squares as they go; written here, 25 lines |

Glass: the lens and the pane, only while it is read. The tiles are one SVG path a colour, however many there are; the words over them are text of the page.
Open, and decided: groups have a colour and their name over them, one level deep, and what is deeper is one tile, for a third level is not read by anybody at this size; without groups all are one colour, for a colour that says nothing asks what it says; the fill is pale, so that the words on it are the page's own and read in both themes; the largest stands first at the top, and the keys go in that order; a name stands in its tile where it has room, in whole words, and its number only where all of it fits; the lens bends no further in than 8 px, or the words would be there twice; the values stand beside the tile, or under or over it, and on a tile that fills nearly all there is they stand at its foot, for past the drawing a Dialog would cut them off.
## page
```ts
{
    slug: 'treemap',
    group: 'components',
    title: 'Treemap',
    name: 'GlassTreemap',
    description: 'What a whole is made of, each part a tile as large as it counts, in groups if you like. A pane of clear glass goes to a tile and takes its size, and beside it stand its number and its shares.',
    verb: 'Pack',
    signature: 'The glass takes the size of what it reads, from the largest tile to the smallest.',
    hero: 'glass-treemap-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Many parts of one whole: spending, a disk, the sales of a shop.',
          'Parts of parts: rent in house, trains in travel.',
          'Finding what takes the most room at a glance.',
        ],
        avoid: [
          'Up to six parts: use Chart as a donut, which is easier to compare.',
          'Numbers that have to be compared closely: use Chart with bars, for lengths are read better than areas.',
          'Numbers under zero: a tile cannot be less than nothing.',
        ],
      },
      { type: 'install', item: 'treemap' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const spent = [
  { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
  { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
]

<GlassTreemap
  aria-label="Spent in October"
  data={spent}
  valueLabel="Spent"
  format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
/>`,
      },
      {
        type: 'p',
        text: 'A part with `children` is a group: it is as large as they are together, and has a colour and its name over them. Groups inside a group are one tile, the sum of what is in them. What is nothing or less has no tile. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-treemap-flat', title: 'Without groups, from one state to another' },
      {
        type: 'p',
        text: 'Without groups all tiles are one colour, `tone`. In new data every tile goes to its new place and size on a spring: one with the same `label` in the same group is the same one.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: 'GlassTreemapNode[]', description: 'The parts, in any order, each with a `label` and a `value`, or with `children`. At the first level also a `tone` or a `color`.' },
          { name: 'tone', type: 'GlassChartTone', default: "'blue'", description: 'The colour of all of them where there are no groups.' },
          { name: 'height', type: 'number', default: '320', description: 'How tall it is, in px. The width is that of its place.' },
          { name: 'valueLabel, groupLabel', type: 'string', default: "'Value', 'Group'", description: 'What the numbers and the groups are, for the table a screen reader has.' },
          { name: 'ofAllLabel, ofGroupLabel', type: 'string', default: "'Of all', 'Of its group'", description: 'What the two shares are called, on the pane and in the table.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How the numbers are written.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of numbers and shares.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when no part is more than nothing.' },
          { name: 'active', type: 'number | null', description: 'The tile that is read, counted through all groups in the order of `data`; `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings its numbers and shares as a table for screen readers. Give it an `aria-label`: it names the table and the drawing.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from the largest tile to the smallest, group by group, and say its number and its shares; Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.',
          'On a touch screen a tap reads and stays, and a finger that goes sideways, or that rested first, reads along; one that goes up or down at once scrolls the page.',
          'The words are in the colour of the page and not in that of their tile. A name with no room is left out there: the pane and the table have it.',
          'With reduced motion the tiles fade in and the lens is at each one at once. Without WebGL2 the lens is a plain pane, and the one beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'treemap', title: 'GlassTreemap', description: 'Pack: the parts of a whole as tiles, each as large as it counts, in groups with a colour each, read with the glass of GlassChart. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-treemap.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'treemap', text: 'Treemap: what a whole is made of, each part a tile as large as it counts, read with glass that takes its size.' },
```
## task
Show where the money of a month went as tiles, in groups for house, food, travel and rest, each with a colour.
## also
tree map|area chart of parts|disk usage|heat tiles|hierarchy chart|mosaic
## skill
| Pack | many parts of one whole, in groups | `GlassTreemap` | `treemap` |
## imports
| `GlassTreemap` | `glass-treemap` | `data` (`label`, `value`, `children`, `tone`), `tone`, `height`, `format`, `ofAllLabel`, `ofGroupLabel`, `active` |
## agents
- `glass-treemap.tsx` (pack): `squares` lays out weights, the largest first; groups first, then the tiles in each. One path a colour, whatever the number of tiles; the words are elements of the page that `paint` moves with their tile, and whether a word has room is measured before (`named`), never by looking at the page. The lens has the tile's own size (`large` in Chart's `Spot`), and its bend stops 8 px in.
## index
export { GlassTreemap, type GlassTreemapNode, type GlassTreemapProps } from './glass-treemap'
## shared
`glass-chart.tsx`, in commits of their own: a `Spot` may be `large`, and where a pane has no room beside a round lens it goes under or over it, on a large one to its foot; `usePercent` (Funnel Chart's, word for word); numbers on the scales have a direction of their own, so that a minus stands before its number right to left. Chart's four demos measured the same before and after.
## edges
- The value: `active` refused, 80 ms late, a tile that is not there, given at first: tested.
- Data: none, only nothing, one tile, under zero, text, NaN, Infinity and null, 1e308 twice, 1e-300, one large beside a hundred small, all alike, one name for all, no names, two groups of one name, one that is no group beside groups, three levels, 3,000 tiles, 30 px tall, emptied while it is read, another order (nothing moves), millions with cents and very long words at 320 px: tested. The areas are measured against the numbers.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, on the name of a group, tap, a finger that goes sideways, one that rested and goes any way, a touch elsewhere: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, Escape, Tab back to where it was, right to left, what is said, the table: tested.
- Open and close: the lens alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; in a Dialog, a Sheet and a Popover the tile and its name are found inside the lens, light and dark; 390 and 320 px, right to left.
- Glass and theme: light, dark, no WebGL2: pictures, also with the lens.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Fifteen breaks put in on purpose: twelve made a line fail. Two of the other three got a line of their own since (what is under zero counts for nothing, the smallest are drawn too); the last, that the last row goes to the very edge, changes nothing that can be seen.
3,000 tiles: forty steps of the pointer in 0.5 s here, without a graphics card.
Where hundreds of tiles are a few px each they become dots with no words; the pane still reads every one.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
