---
slug: radar-chart
title: Radar Chart
name: GlassRadarChart
file: glass-radar-chart.tsx
kind: lists
after: chart
sdk: none
---
## decided
Several measures of one thing at once, as one shape: Chart lays rows along an axis, and here they go round, so that a round year closes and a thing has a figure one knows again.

| Piece | Part |
| --- | --- |
| rows, series, colours, dashes, writing of numbers, the empty state, the table | Chart's own, imported |
| the lens, the pane, the pointer, the finger that rests, the keys | Chart's `ReadingGlass` (`ring`: it takes the short way round) and `useReading` |
| going over to new values | Chart's `useMoves`, on Sheet's spring |
| the scale | Chart's `niceTicks`, after round steps that end exactly where the scale does: out of ten the rim is ten |

Glass: the lens and the pane, only while it is read. The marks are SVG.
Open, and decided: the lens rides the shape that is furthest out where it is, and a point of every other shape goes along on its own; the pane stands on the outer side, off the shape. A missing value leaves a shape open, and an open one has no fill, for a fill would say there is a value. All spokes have one scale: a scale for each would make the shape say whatever one likes. A number of the scale is left out where a shape goes through it. From 24 spokes on the rings are round and the spokes are not drawn; names that would lie on each other are left out, and the pane has them.
## page
```ts
{
    slug: 'radar-chart',
    group: 'components',
    title: 'Radar Chart',
    name: 'GlassRadarChart',
    description: 'Several measures of one thing as a shape around a middle: marks out of ten, or the months of a year. A clear lens goes along its outline and says what each corner is.',
    verb: 'Weigh',
    signature: 'The reading glass of Chart goes round the outline, and a point goes along on every other shape.',
    hero: 'glass-radar-chart-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What a thing is good at and what not: four to ten marks on the same scale.',
          'Two or three things side by side, where the shape says more than each number.',
          'What goes round and begins again: the months of a year, the hours of a day.',
        ],
        avoid: [
          'Which is the largest: use Chart with bars. A length is read off better than a distance from a middle.',
          'Measures of different kinds, such as a price and a distance: use Table.',
          'More than three shapes: they hide each other. Use a chart for each.',
        ],
      },
      { type: 'install', item: 'radar-chart' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'

const marks = [
  { of: 'Quiet', lisbon: 8.4, porto: 6.9 },
  { of: 'Kitchen', lisbon: 7.1, porto: 8.8 },
  { of: 'Beds', lisbon: 9.2, porto: 7.5 },
  { of: 'Garden', lisbon: 6.3, porto: null },
]

<GlassRadarChart
  aria-label="What guests say, out of ten"
  data={marks}
  x="of"
  series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
  max={10}
/>`,
      },
      {
        type: 'p',
        text: 'A row is a spoke, from the top clockwise, and a series is a shape. Rows, series and numbers are said as in Chart. Every spoke has the same scale from the middle out: say `max` where the best there can be is known, or the best of the data stands near the rim and looks like it. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-radar-chart-compare', title: 'Two shapes, and one that is open' },
      {
        type: 'p',
        text: 'New values go to their places on a spring. A value that is missing (`null`) leaves its shape open there, and an open shape has no fill. Each shape has its own dash as well as its own colour.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: 'Row[]', description: 'The rows, a spoke each, from the top clockwise. Three or more make a shape.' },
          { name: 'series', type: '{ key, label?, tone?, color? }[]', description: 'The shapes: the field with its numbers, its name and its colour, as in Chart.' },
          { name: 'x', type: 'keyof Row | (row) => string | number', description: 'What a row is of, written at the end of its spoke on two lines at most.' },
          { name: 'min', type: 'number', description: 'The value in the middle. By default 0, or less where there is less. It never cuts the data.' },
          { name: 'max', type: 'number', description: 'The value at the rim: `10` for marks out of ten. By default a round number over the highest.' },
          { name: 'height', type: 'number', default: '280', description: 'How tall it is with the names around it, in px. The width is that of its place.' },
          { name: 'legend', type: 'boolean', description: 'The names of the shapes over it. By default where there is more than one.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How numbers are written. With options, the scale shortens its own.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the numbers.' },
          { name: 'xLabel', type: 'string', description: 'What the rows are of (`Mark for`), for the table a screen reader has.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when no row has a value.' },
          { name: 'active', type: 'number | null', description: 'The row that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the chart.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from spoke to spoke and say its values, Home and End to the first and the last, and Escape puts the lens away.',
          'On a touch screen a tap reads and stays. A finger that rests reads, and then goes round; one that goes up or down at once scrolls the page.',
          'Shapes differ in their dash and not only in colour.',
          'With reduced motion the shapes fade in and the lens is at each spoke at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'radar-chart', title: 'GlassRadarChart', description: 'Weigh: several measures of one thing as a shape around a middle, or a few shapes to compare, read with a clear lens that goes along the outline. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-radar-chart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'radar-chart', text: 'Radar Chart: marks out of ten or the months of a year as a shape around a middle, read with the lens of Chart.' },
```
## task
Show what guests say of two houses, out of ten for quiet, kitchen, beds and garden, as a radar chart.
## also
spider chart|web chart|star chart|polar chart|skills chart|radar
## skill
| Weigh | several measures of one thing on one scale, as a shape | `GlassRadarChart` | `radar-chart` |
## imports
| `GlassRadarChart` | `glass-radar-chart` | `data`, `x`, `series`, `min`, `max`, `height`, `format`, `legend`, `active` |
## agents
- `glass-radar-chart.tsx` (weigh): rows around a middle. What it is read with, its colours and its moves come from `glass-chart.tsx`: change them there. `at` of the lens is in turns, and `radiusAt` gives the straight edge between two corners, so the lens keeps to the line and does not cut the corner. An open shape is never filled. One scale for all spokes, whatever is asked for.
## index
export { GlassRadarChart, type GlassRadarChartProps } from './glass-radar-chart'
## shared
`glass-chart.tsx`, each in a commit of its own ("Shared: …"), nothing of which a chart that is there now uses or shows:
- `export` before what Heatmap also needs (already on `consistency`), and before `DASHES`, `RIM`, `Tracks`, `useMoves`, `useAxis`, `Sample`, `layOut`.
- the axis is a component of its own (`Axis`), same elements in the same places; `layOut` takes `bands`.
- `Spot` may say `side` (which side the values stand on), `xs` (points beside each other) and `width`, `height` (the lens goes to another size); `ReadingGlass` takes `least` (what its numbers cannot do without).
- repairs that Chart gets as well: a finger that has rested reads whichever way it then goes, and the page does not scroll with it (`useReading`; the ring of the Donut lost it going down); the Donut's keys go clockwise from right to left too (`dir="ltr"` on what takes them); names in the legend and on the pane are cut at their own end from right to left (`dir="auto"`).
Checked: every path, name, lens and pane of Chart's four demos, wide and on a phone, at 30 stops of the pointer, is where it was before, to a tenth of a px.
## edges
- The value: `active` refused, 80 ms late, a row that is not there, given at first, changed from outside: tested.
- Data: none, only gaps, one, two, a gap (open, no fill), one alone (a dot), all zero, all alike, under zero, 1e300 beside 1e-300, text and NaN among the numbers, three of one name, a thousand spokes, min over max, emptied and made smaller while it is read, long German, English and Arabic names, an emoji: tested.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, tap, a finger that rests and goes round, a touch elsewhere: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, Escape, Tab back to where it was, what is said, the table: tested.
- Open and close: the lens alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; 390 and 320 px, seven digits with cents on a pane at 320 px, right to left.
- Glass and theme: light, dark, on a Panel, no WebGL2: pictures, also with the lens.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Failed first and then repaired: a finger at the side that goes round downwards, the keys from right to left, a long word torn in two, a name under the lens (judges); names cut by a hair ("Server"), a long word out of the pane, out of ten the rim was twelve, a number past the end of the pane at 320 px. Eight breaks put in on purpose (rim, open shapes, names, pane side, reveal) made 16 lines fail.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
