---
slug: scatter-plot
title: Scatter Plot
name: GlassScatterPlot
file: glass-scatter-plot.tsx
kind: lists
after: chart
sdk: none
---
## decided
Two numbers a thing, and the question whether they have to do with each other. In Chart the things stand in a row; here nothing has an order, so both sides are scales.

| Piece | Part |
| --- | --- |
| the upright scale, the lines and numbers | Chart's `layOut`, `Axis` (with `upright` lines), `useAxis` |
| the lower scale | `niceTicks`, `tickFormat` and `spaced` of `glass-chart-scale.ts`, by the rules of the upright one |
| the round lens, the pane, the pointer, the finger, the keys | Chart's `ReadingGlass` with `LOUPE`, `useReading` |
| going over to new numbers, coming in from the first on | Chart's `useMoves`, a track a point |
| colours, writing of numbers, the empty state, the table | Chart's own |

Glass: the lens and the pane, only while it is read. The points are one SVG path a group, however many there are.
Open, and decided: a group has a colour and a shape, so the colours are not needed; the pointer reads the nearest point up to 48 px away, and nothing beyond, for a lens that jumps across half the plot says nothing; the keys go along the lower axis; on a large bubble a small one that lies on it can be read; bubbles tell by their area; a size that is none, zero or under it is the smallest bubble; those on one spot are named together, three and then a number; a point is the same one in new data if it has the same `label`.
## page
```ts
{
    slug: 'scatter-plot',
    group: 'components',
    title: 'Scatter Plot',
    name: 'GlassScatterPlot',
    description: 'Two numbers of a great many things, a point each, to see whether they go together. A round lens goes to the nearest point, and beside it stand its name and its numbers.',
    verb: 'Relate',
    signature: 'Each group has a colour and a shape of its own, so it is read without the colours too.',
    hero: 'glass-scatter-plot-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'Whether two numbers go together: price and distance, age and weight, time and marks.',
          'Finding the odd one: a point that stands far from the rest.',
          'A third number as the size of a bubble, for up to about thirty things.',
        ],
        avoid: [
          'One number over time: use Chart with a line.',
          'One number for each of a few things: use Chart with bars, for lengths are easier to compare.',
          'So many points that they lie on each other everywhere: count them in squares with Heatmap.',
        ],
      },
      { type: 'install', item: 'scatter-plot' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'

const houses = [
  { name: 'Mill House', km: 2.4, price: 140, place: 'In town' },
  { name: 'Pier House', km: 0.9, price: 210, place: 'By the water' },
  { name: 'Summit House', km: 7.8, price: 65, place: 'In the hills' },
]

<GlassScatterPlot
  aria-label="Houses by distance and price"
  data={houses}
  x="km"
  xLabel="Distance"
  y="price"
  yLabel="A night"
  label="name"
  group="place"
/>`,
      },
      {
        type: 'p',
        text: 'Both scales have round numbers and begin at zero, unless that would press the points into a corner. A point with no `x` or no `y` is left out. Several on the same spot are named together on the pane. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-scatter-plot-bubbles', title: 'Bubbles, and a line of your own' },
      {
        type: 'p',
        text: '`size` makes the points bubbles whose area is the number. In new data a point with the same `label` is the same one and goes to its new place on a spring. What you return from `children` is drawn over the points in SVG: it is given `x(value)`, `y(value)` and the edges of the drawing.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: 'Row[]', description: 'The things, in any order.' },
          { name: 'x, y', type: 'keyof Row | (row) => number', description: 'The number along the lower axis, and the one up the other.' },
          { name: 'size', type: 'keyof Row | (row) => number', description: 'A third number, told by the area of the point. Without it all are alike.' },
          { name: 'label', type: 'keyof Row | (row) => string', description: 'What a point is, over its numbers on the pane.' },
          { name: 'group', type: 'keyof Row | (row) => string', description: 'What it belongs to: each has a colour and a shape.' },
          { name: 'groups', type: '{ key, label?, tone?, color? }[]', description: 'The groups in their order, with names and colours. Without it they come as in `data`.' },
          { name: 'xLabel, yLabel', type: 'string', default: "'x', 'y'", description: 'What the numbers are called: at the axes if you give them, on the pane and in the table.' },
          { name: 'sizeLabel, groupLabel', type: 'string', default: "'Size', 'Group'", description: 'The same for the size, and for the groups in the table.' },
          { name: 'format, xFormat, sizeFormat', type: 'NumberFormatOptions | (value) => string', description: 'How the upright numbers, the lower ones and the sizes are written.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the numbers.' },
          { name: 'min, max, xMin, xMax', type: 'number', description: 'The scales take in at least these values. They never cut the data.' },
          { name: 'height', type: 'number', default: '280', description: 'How tall the drawing is with its numbers, in px. The width is that of its place.' },
          { name: 'legend', type: 'boolean', description: 'The names of the groups over the drawing. On its own: where there is more than one.' },
          { name: 'children', type: '(area) => ReactNode', description: 'SVG of your own over the points: a line through them, a field.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when no point has both numbers.' },
          { name: 'active', type: 'number | null', description: 'The point that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the plot.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from point to point along the lower axis and say each one, Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.',
          'On a touch screen a tap reads the nearest point and stays, and a finger that goes sideways, or that rested first, reads along; one that goes up or down at once scrolls the page.',
          'Groups differ in shape and not only in colour. There are six shapes and six colours: more groups than that begin again with the shapes and are grey.',
          'With reduced motion the points fade in and the lens is at each one at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'scatter-plot', title: 'GlassScatterPlot', description: 'Relate: two numbers of many things, a point each, with a colour and a shape for each group, on the scales of GlassChart and read with its round lens. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-scatter-plot.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'scatter-plot', text: 'Scatter Plot: whether two numbers go together, a point for each thing or a bubble for a third number, read with the lens of Chart.' },
```
## task
Show whether houses cost less the farther they are from the centre, a point each, with a colour and a shape for each part of town.
## also
bubble chart|xy chart|point chart|correlation|dot plot
## skill
| Relate | whether two numbers go together, over many things | `GlassScatterPlot` | `scatter-plot` |
## imports
| `GlassScatterPlot` | `glass-scatter-plot` | `data`, `x`, `y`, `size`, `label`, `group`, `groups`, `xLabel`, `yLabel`, `format`, `xFormat`, `children`, `active` |
## agents
- `glass-scatter-plot.tsx` (relate): points on Chart's upright scale (`layOut`, `Axis` with `upright`) and a lower one by the same rules. One path a group, whatever the number of points; a track of `useMoves` a point, named by its `label`. The reading order is `stops`, along the lower axis. Shapes are all of about one area: a new one has to be too.
## index
export { GlassScatterPlot, type GlassScatterGroup, type GlassScatterPlotArea, type GlassScatterPlotProps } from './glass-scatter-plot'
## shared
`glass-chart.tsx`, in commits of their own: `Axis` takes `upright` lines; `WHOLE` is exported; `layOut` leaves zero out for a price that never moved; a word on the pane loses no 0.03 px to its number. `glass-chart-scale.ts`: `tickFormat` takes the `style`, and money has both its digits on a scale ($3.75, $3.50). Chart's four demos measured the same before and after all of them.
## edges
- The value: `active` refused, 80 ms late, a point that is not there, given at first: tested.
- Data: none, only halves, one point, one at nothing, all on one spot, under zero and on both sides of it, 1e300 beside 1e-300, text, NaN and Infinity, sizes that are none or under zero, 14 groups, a group nobody named, 3,000 points, min over max, made fewer and emptied while it is read, another order (nothing moves), eight digits with cents and very long words at 320 px: tested.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse beside a point and far from all, a small bubble on a large one, tap, a finger that goes sideways, one that rested and goes up, a touch elsewhere: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, Escape, Tab back to where it was, right to left, what is said, the table: tested.
- Open and close: the lens alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; in a Dialog, a Sheet and a Popover the point is found inside the lens by its colour, light and dark; 390 and 320 px, right to left.
- Glass and theme: light, dark, no WebGL2: pictures, also with the lens.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Fourteen breaks put in on purpose: twelve made a line fail. Not told by any line: that a large bubble is reached from its rim and not from its middle, and the order of two points straight over each other.
3,000 points: forty steps of the pointer in 1.2 s here, without a graphics card.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
