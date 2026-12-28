---
slug: sankey-chart
title: Sankey Chart
name: GlassSankeyChart
file: glass-sankey-chart.tsx
kind: lists
after: chart
sdk: none
---
## decided
Where an amount comes from and where it goes. Chart compares sizes, Funnel Chart follows one amount that gets less; here amounts split and come together, and the width of a band is the number.

| Piece | Part |
| --- | --- |
| colours, writing of numbers, the empty state, the table | Chart's own, imported |
| shares (99.9% is not 100%) | Funnel Chart's `usePercent` |
| the lens, the pane, the pointer, the finger, the keys | Chart's `ReadingGlass` (`across`, with `RIM`) and `useReading` |
| going over to new values, the names that go along | Chart's `useMoves` and `useAxis` |
| coming in | a line's: from its start on, once (`DRAW`) |
| columns, the order with few crossings, places | `glass-graph.ts`, new, which Flow Diagram stands on too |

Glass: the lens and the pane, only while it is read. The marks are SVG.
Open, and decided: the things are found in the flows, so `data` alone is enough and `nodes` only adds names and colours. All one colour until you say otherwise, as Funnel Chart. The order goes by which flows there are and never by their size, so with new numbers nothing passes anything on its way. A flow over several columns keeps a lane of its own in each, so it never lies on a bar it does not belong to. A circle cannot be drawn from left to right: the flow that closes it is left out of the drawing and is in the table. `active` is the thing's name or the flow's place in `data`, for places in a drawing are nothing a user knows.
## page
```ts
{
    slug: 'sankey-chart',
    group: 'components',
    title: 'Sankey Chart',
    name: 'GlassSankeyChart',
    description: 'Where an amount comes from and where it goes: bands as wide as what flows in them. A pane of clear glass lies over a bar or a band and says how much it is.',
    verb: 'Channel',
    signature: 'Bands run from column to column, and the ones that belong to what you read grow stronger.',
    hero: 'glass-sankey-chart-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'An amount that splits and comes together: money, energy, guests.',
          'Two to five steps, with a handful of things in each.',
        ],
        avoid: [
          'One amount that only gets less from step to step: use Funnel Chart.',
          'The parts of one whole: use the ring of Chart.',
          'Steps and decisions without amounts: use Flow Diagram.',
        ],
      },
      { type: 'install', item: 'sankey-chart' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'

<GlassSankeyChart
  aria-label="A month's money"
  data={[
    { from: 'Salary', to: 'Budget', value: 3200 },
    { from: 'Budget', to: 'Rent', value: 1400 },
    { from: 'Budget', to: 'Food', value: 620 },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'The things are found in the flows by their names. Each stands in the column after the last one that leads to it, and those that lead nowhere stand at the end. A flow that leads back to where it came from cannot be drawn this way: it is left out of the drawing, and is in the table for screen readers. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-sankey-chart-colors', title: 'Colours, and new numbers' },
      {
        type: 'p',
        text: 'Say a `tone` in `nodes` and all that flows out of that thing has it; a flow can have one of its own. With new numbers everything goes to its new size on a spring, and nothing changes its order.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: '{ from, to, value, tone?, color? }[]', description: 'The flows. `value` may be `null`. Two between the same things are two bands.' },
          { name: 'nodes', type: '{ id, label?, tone?, color? }[]', description: 'More about the things: a name to show in place of the one in `data`, a colour. Their order here says which stands first where no other has fewer crossings.' },
          { name: 'tone', type: 'GlassChartTone', default: "'blue'", description: 'The colour of whatever has none of its own, one of Chart\'s nine. `color` is one of your own.' },
          { name: 'height', type: 'number', default: '280', description: 'How tall it is, in px. The width is that of its place.' },
          { name: 'amounts', type: 'boolean', default: 'true', description: 'The amounts beside the names. In a narrow place they are only on the pane.' },
          { name: 'inLabel', type: 'string', default: "'In'", description: 'What comes into a thing, on the pane, where that is not what goes out of it. `outLabel` (`Out`) is the other.' },
          { name: 'ofSourceLabel', type: 'string', default: "'Share'", description: 'What a flow\'s share of all that leaves the same thing is called.' },
          { name: 'fromLabel', type: 'string', default: "'From'", description: 'What a flow comes from, for screen readers. `toLabel` (`To`) is where it goes, and `valueLabel` (`Value`) stands over the amounts in the table.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How the numbers are written. Shares are always per cent.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the numbers.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when no flow has an amount.' },
          { name: 'active', type: 'string | number | null', description: 'What is read: a thing by its name (or `id`), a flow by its place in `data`. `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings every flow with its amount and its share as a table for screen readers. Give it an `aria-label`: it names the table and the chart.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from a thing to each flow out of it and on to the next thing, Home and End to the first and the last, and Escape puts the glass away.',
          'On a touch screen a tap reads and stays; a finger that goes up or down scrolls the page.',
          'On a page that is read from right to left it flows that way too.',
          'With reduced motion the drawing fades in and the glass is in each place at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'sankey-chart', title: 'GlassSankeyChart', description: 'Channel: where an amount comes from and where it goes, as bands as wide as what flows in them, read with a pane of clear glass. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-sankey-chart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'sankey-chart', text: 'Sankey Chart: where an amount comes from and where it goes, as bands as wide as what flows in them, read with the lens of Chart.' },
```
## task
Show how a month's income splits into rent, food and savings as a sankey chart.
## also
sankey diagram|flow chart of amounts|money flow|energy flow|alluvial
## skill
| Channel | where amounts come from and go to | `GlassSankeyChart` | `sankey-chart` |
## imports
| `GlassSankeyChart` | `glass-sankey-chart` | `data`, `nodes`, `tone`, `height`, `amounts`, `inLabel`, `outLabel`, `ofSourceLabel`, `format`, `active` |
## agents
- `glass-sankey-chart.tsx` (channel): bars and bands. What it is read with, its colours and its moves come from `glass-chart.tsx`: change them there. Columns, order and places are `glass-graph.ts`, which knows no React and which Flow Diagram uses too: the order must not go by a value, or bars would pass each other with every new number, and `stand` is exact (isotonic regression), so nothing jumps. A flow over several columns has a stop in each, which takes room as a bar does. Bands come out from under the middle of a bar, so the bars are drawn after them. `NAME.beside` keeps the names clear of the lens on a bar.
## index
export { GlassSankeyChart, type GlassSankeyChartProps, type GlassSankeyFlow, type GlassSankeyNode } from './glass-sankey-chart'
## shared
Made on this branch in commits that begin with "Shared:". It also stands on what `new100/w2-charts` changed in `glass-chart.tsx` (that branch is merged into this one).
- `glass-funnel-chart.tsx`: the way it writes a share is a hook of its own, `export function usePercent(locale)`. Nothing else changes.
- `glass-chart.tsx`: `ReadingGlass` takes `level?: boolean` (default false): the pane stands level with a lens that is taller than wide too, and not at the top. Nothing changes without it.
- New, and part of this component: `glass-graph.ts`.
## edges
- The value: `active` refused, 80 ms late, a name that is not there, given at first: tested.
- Data: none, only gaps, one, zero, none known, under zero, one in a hundred thousand, 1e300 beside 1e-300, text and Infinity, no names, `__proto__`, two between the same two, a circle, to itself, a leap over a column, 300 flows, a chain of 4,000, a height of nothing, changed and emptied while it is read (the same thing stays read), long German, English and Arabic names, an emoji: tested.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, tap, a finger that rests, a touch elsewhere: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, Escape, Tab, what is said, the table: tested.
- Open and close: the glass alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; 390 and 320 px, right to left: no name on another, none past the drawing.
- Glass and theme: light, dark, no WebGL2: pictures, also with the lens on a bar and on a band.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Ten breaks put in on purpose; nine made lines fail, and the one that was not seen (what leads nowhere no longer stands at the end) has a line of its own now.
On a phone the amounts are only on the pane where they do not fit, and a name longer than its room is on two lines or cut.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
