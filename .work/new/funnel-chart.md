---
slug: funnel-chart
title: Funnel Chart
name: GlassFunnelChart
file: glass-funnel-chart.tsx
kind: lists
after: chart
sdk: none
---
## decided
The same people at one step after the other, and how many are left. Lying bars of Chart show the sizes; here they stand on one middle line with a pale piece between two, and the numbers that matter are shares: of the first step and of the one before.

| Piece | Part |
| --- | --- |
| colours, writing of numbers, the outline of a bar, the empty state, the table | Chart's own, imported |
| the lens that lies over a row, the pane, the pointer, the finger, the keys | Chart's `ReadingGlass` (`lying`, with `RIM`) and `useReading` |
| going over to new values | Chart's `useMoves`, on Sheet's spring |
| sizes | the corners (6 px) and the share of a row (0.66 there, 0.64 here) of Chart's bars |

Glass: the lens and the pane, only while it is read. The marks are SVG.
Open, and decided: bars and not slanted sides alone, for the width of a slanted one is a different number at every height; one colour, for they are the same people, and `tone` on a step that is to stand out; the steps are not sorted, and one may be larger than the one before; a missing one has a dash and no piece at either side; the shares go first where it is narrow; 99.9% is not written as 100%, nor 0.001% as 0%. `active` is a step's place in `data`.
## page
```ts
{
    slug: 'funnel-chart',
    group: 'components',
    title: 'Funnel Chart',
    name: 'GlassFunnelChart',
    description: 'How many are left after each step, from the first visit to the booking. A pane of clear glass lies over a step and says its share of the first one and of the one before.',
    verb: 'Sift',
    signature: 'Bars that open from one middle line, and what is lost between two of them as a pale piece.',
    hero: 'glass-funnel-chart-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'People or things that go through steps in one order, and get fewer: a visit, a choice, a booking.',
          'Where most of them are lost, at a glance.',
          'Three to eight steps.',
        ],
        avoid: [
          'Things of which none comes from the other: use Chart with bars.',
          'The parts of a whole: use the ring of Chart.',
          'Which step someone is at now: use Stepper.',
        ],
      },
      { type: 'install', item: 'funnel-chart' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'

<GlassFunnelChart
  aria-label="From a visit to a booking"
  data={[
    { label: 'Opened the page', value: 12400 },
    { label: 'Picked dates', value: 5180 },
    { label: 'Booked', value: 1240 },
  ]}
/>`,
      },
      {
        type: 'p',
        text: 'The steps stand in your order and are not sorted. The widest bar is the largest number, which need not be the first. A step whose number is missing (`null`) is a dash with no bar. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-funnel-chart-weeks', title: 'A step that stands out, and new numbers' },
      {
        type: 'p',
        text: 'All steps have one colour, for they are the same people. A `tone` on one of them points at it. New numbers go to their places on a spring.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: '{ label, value, tone?, color? }[]', description: 'The steps, from the first to the last. `value` may be `null`; `tone` and `color` are for a step that is to stand out.' },
          { name: 'tone', type: 'GlassChartTone', default: "'blue'", description: 'The colour of all steps, one of Chart\'s nine. `color` is one of your own.' },
          { name: 'height', type: 'number', description: 'How tall it is, in px. By default 56 a step. The width is that of its place.' },
          { name: 'shares', type: 'boolean', default: 'true', description: 'The share of the first step beside each number. In a narrow place it is only on the pane.' },
          { name: 'ofFirstLabel', type: 'string', default: "'Of the first'", description: 'What a step\'s share of the first one is called, on the pane and in the table.' },
          { name: 'ofPreviousLabel', type: 'string', default: "'Of the one before'", description: 'What its share of the step before is called.' },
          { name: 'valueLabel', type: 'string', default: "'Value'", description: 'What the numbers are (`Guests`), over their column in the table a screen reader has.' },
          { name: 'xLabel', type: 'string', description: 'What the steps are (`Step`), over the first column of that table.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How the numbers are written: `{ maximumFractionDigits: 0 }` for people, where they may come with a fraction. Shares are always per cent.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of the numbers.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when no step has a number.' },
          { name: 'active', type: 'number | null', description: 'The step that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings its numbers and both shares as a table for screen readers. Give it an `aria-label`: it names the table and the chart.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from step to step and say its number and its shares, Home and End to the first and the last, and Escape puts the glass away.',
          'On a touch screen a tap reads and stays; a finger that goes up or down scrolls the page.',
          'A step in a colour of its own should say why in words too.',
          'With reduced motion the bars fade in and the glass is at each step at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'funnel-chart', title: 'GlassFunnelChart', description: 'Sift: how many are left after each step, as bars on one middle line with their shares, read with a pane of clear glass. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-funnel-chart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'funnel-chart', text: 'Funnel Chart: how many are left after each step, with their share of the first and of the one before, read with the lens of Chart.' },
```
## task
Show how many visitors open the page, pick dates and book, as a funnel chart.
## also
conversion funnel|sales funnel|pipeline chart|drop-off|steps chart
## skill
| Sift | how many are left after each step | `GlassFunnelChart` | `funnel-chart` |
## imports
| `GlassFunnelChart` | `glass-funnel-chart` | `data`, `tone`, `height`, `shares`, `ofFirstLabel`, `ofPreviousLabel`, `valueLabel`, `format`, `active` |
## agents
- `glass-funnel-chart.tsx` (sift): lying bars on one middle line. What it is read with, its colours and its moves come from `glass-chart.tsx`: change them there. The piece between two bars begins where the straight side of a bar ends, under its round corner, so the bars have to be drawn after all the pieces. It is not sorted, and one colour is the rule.
## index
export { GlassFunnelChart, type GlassFunnelChartProps, type GlassFunnelStep } from './glass-funnel-chart'
## shared
Nothing of its own: what Radar Chart lists.
## edges
- The value: `active` refused, 80 ms late, a step that is not there, given at first: tested.
- Data: none, only gaps, one, a gap, no first, a later one that is larger, zero, one in a hundred thousand, 999 of 1,000, all zero, under zero, 1e300 beside 1e-300, text and NaN, three of one name, 300 steps, a height of nothing, made fewer and emptied while it is read, long German, English and Arabic names, an emoji, millions with cents at 320 px: tested.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, tap, a finger that rests, a touch elsewhere: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, Escape, Tab, what is said, the table: tested.
- Open and close: the glass alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; 390 and 320 px, right to left.
- Glass and theme: light, dark, on a Panel, no WebGL2: pictures, also with the lens.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Nine breaks put in on purpose made 14 lines fail; one of them (scaled by the first step and not by the largest) was not seen, and has a line of its own now.
In a short chart the pane fits neither under a middle row nor over it: it stands under it and reaches past the foot, never past the top.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
