---
slug: heatmap
title: Heatmap
name: GlassHeatmap
file: glass-heatmap.tsx
kind: lists
after: chart
sdk: none
---
## decided
Numbers on two axes at once, as steps of one colour. Chart draws numbers as places; where there are a hundred or more of them and the pattern matters, only a grid shows it.

| Piece | Part |
| --- | --- |
| colours, writing of numbers, the empty state, the table for a screen reader | Chart's own, imported |
| the lens, the pane, the pointer, the finger that rests | Chart's `ReadingGlass` and `useReading`; the lens has a second number and so goes both ways |
| names along the axis | Chart's `spaced`, 12 px, `QUIET` |
| sideways scroll | `useSideFade`, `GlassScrollBar` |
| dates | UI SDK's, on plain days with no clock |

Glass: the lens and the pane, only while it is read. The cells are plain: one SVG path a step. No glass a cell, no element a cell.
Two components in one file: `GlassHeatmap` for rows and columns with names, `GlassHeatmapDays` for a year of days, a column a week. They share all but the data.
Open, and decided: five steps, for more are not told apart; zero is a step of its own where the scale begins there, and missing is a frame; with values on both sides of zero two colours, blue over it and orange under it; `min` and `max` in the wrong order are not heard. No numbers in the cells: on a step of middle strength neither white nor black words have 4.5:1 in every tone; the pane and the table have them. Under 11 px a column it scrolls, and days begin at the newest end.
## page
```ts
{
    slug: 'heatmap',
    group: 'components',
    title: 'Heatmap',
    name: 'GlassHeatmap',
    description: 'Numbers on a grid as steps of one colour: hours by weekday, or a year of days. A clear lens goes over the cells and says what each one is.',
    verb: 'Shade',
    signature: 'The reading glass of Chart goes from cell to cell, both ways, and the number rolls beside it.',
    hero: 'glass-heatmap-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A number for every pair of two things: a weekday and an hour, a place and a month.',
          'What someone did on each day of a year (`GlassHeatmapDays`).',
          'A great many values where the pattern matters, and not each number.',
        ],
        avoid: [
          'One thing over time, or sizes to compare: use Chart. A length is read off better than a colour.',
          'Numbers that are looked up one by one: use Table.',
          'Picking a day: use Calendar.',
        ],
      },
      { type: 'install', item: 'heatmap' },
      {
        type: 'note',
        text: 'The dates come from UI SDK, so Heatmap needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'

<GlassHeatmap
  aria-label="Guests by the hour"
  rows={['Mon', 'Tue', 'Wed']}
  columns={['9:00', '10:00', '11:00']}
  data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]}
/>

<GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }]} missing={0} />`,
      },
      {
        type: 'p',
        text: 'The colours are those of Chart, in five steps. A cell with no value is an empty frame, and zero is the palest step: nobody came is not the same as nobody counted.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-heatmap-days', title: 'A year of days' },
      {
        type: 'p',
        text: '`GlassHeatmapDays` takes a list of days and makes a column of each week. Where the list has only the days with something in them, `missing={0}` says what the others are. A year that is wider than its place scrolls sideways and starts at its newest end.',
      },
      { type: 'demo', id: 'glass-heatmap-two-ways', title: 'Over and under zero' },
      {
        type: 'p',
        text: 'With values on both sides of zero there are two colours, and both get stronger away from it. `middle` puts that point elsewhere, on a target or a mean; `middle={null}` keeps one colour.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: '(number | null)[][]', description: 'A list for each row, with a number for each column; `null` where there is none.' },
          { name: 'rows', type: 'string[]', description: 'The names of the rows, from the top down.' },
          { name: 'columns', type: 'string[]', description: 'The names of the columns. Where there is no room for all of them, as many as fit are written.' },
          { name: 'GlassHeatmapDays data', type: '{ date, value }[]', description: 'The days that have a value, in any order, each as `2026-10-12`.' },
          { name: 'GlassHeatmapDays from', type: 'string', description: 'The first day, and `to` the last. By default the earliest and the latest in `data`.' },
          { name: 'GlassHeatmapDays missing', type: 'number | null', default: 'null', description: 'The value of a day that is not in `data`: `0` for a list of what was done, `null` where nobody looked.' },
          { name: 'GlassHeatmapDays weekStartsOn', type: 'number', description: 'The first day of a week, from 0 (Sunday) to 6. By default the language\'s.' },
          { name: 'GlassHeatmapDays …', type: 'GlassHeatmap props', description: 'All of those below.' },
          { name: 'tone', type: 'GlassChartTone', default: "'blue'", description: 'Its colour, one of Chart\'s nine. `color` is one of your own.' },
          { name: 'belowTone', type: 'GlassChartTone', default: "'orange'", description: 'The colour of what lies under `middle`. `belowColor` is one of your own.' },
          { name: 'middle', type: 'number | null', description: 'The value from which two colours go apart. By default zero, where there are values on both sides of it; `null` keeps one colour.' },
          { name: 'steps', type: 'number', default: '5', description: 'How many steps a colour has, from 2 to 9.' },
          { name: 'min', type: 'number', description: 'The value of the palest step. By default the lowest there is, or zero where that is near.' },
          { name: 'max', type: 'number', description: 'The value of the full colour. By default the highest there is.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How values are written, on the pane, in the legend and in the table.' },
          { name: 'locale', type: 'string', description: 'The language of numbers and dates. By default the page\'s.' },
          { name: 'legend', type: 'boolean', default: 'true', description: 'The steps and what they go from and to, under the grid.' },
          { name: 'emptyLabel', type: 'string', default: "'No data'", description: 'What is said of a cell with no value.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What stands there when no cell has a value.' },
          { name: 'active', type: '{ row, column } | null', description: 'The cell that is read; with `GlassHeatmapDays` a date. `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width (that of its place by default).' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings its numbers as a table for screen readers. Give it an `aria-label`: it names the table and the grid.',
          'It is one stop for Tab and is read as a slider: the arrow keys go all four ways, Home and End to the ends of a row, Page Up and Page Down to the ends of a column, with Ctrl to the first and the last cell, and Escape puts the lens away.',
          'On a touch screen a tap reads and stays. A finger that goes sideways reads along, or scrolls a grid that is wider than its place.',
          'The steps differ in strength and not only in hue, and each value is on the pane and in the table. The palest ones are faint on purpose: do not let a colour alone say something that has to be known.',
          'With reduced motion the lens is at each cell at once. Without WebGL2 it is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'heatmap', title: 'GlassHeatmap', description: 'Shade: numbers on a grid as steps of one colour, or a year of days, read with a clear lens and a pane beside it.', entries: [liquid('glass-heatmap.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'heatmap', text: 'Heatmap: numbers on a grid as steps of one colour, by hour and weekday or for a year of days, read with the lens of Chart.' },
```
## task
Show how many guests come in each hour of the week as a heatmap, with the closed hours left empty.
## also
heat map|contribution graph|activity calendar|calendar heatmap|matrix|correlation
## skill
| Shade | many numbers on two axes, or a year of days | `GlassHeatmap` | `heatmap` |
## imports
| `GlassHeatmap`, `GlassHeatmapDays` | `glass-heatmap` | `rows`, `columns`, `data`, `tone`, `middle`, `steps`, `min`, `max`, `format`; days: `data`, `from`, `to`, `missing` |
## agents
- `glass-heatmap.tsx` (shade): numbers on a grid. Everything it is read with comes from `glass-chart.tsx` (`useReading`, `ReadingGlass`, `INKS`, `useNumbers`): change it there. One path a step and no element a cell, whatever is asked for. Missing (NaN inside) is a frame and never zero. The order of `stops` for days is by date, so that the first and the last of them are the first and the last day.
## index
export { GlassHeatmap, GlassHeatmapDays, type GlassHeatmapCell, type GlassHeatmapDay, type GlassHeatmapDaysProps, type GlassHeatmapProps } from './glass-heatmap'
## shared
`glass-chart.tsx`: `export` before `INK`, `Ink`, `inkOf`, `LENS`, `LOUPE`, `real`, `useSame`, `usePlace`, `widthOf`, `useSeen`, `Active`, `Words`, `useReading`, `Spot`, `ReadingGlass`, `useLinger`, `Value`, `Sheet`, `useNumbers`, `pictureAgain`; and `ReadingGlass` takes `across` (a second number for `where`, on its own spring, 0 without it) and `mark` (what stands in the middle of the lens). In a commit of its own ("Shared: …"); a chart passes neither.
## edges
- The value: `active` refused, 80 ms late, outside the grid, given at first, changed from outside: tested.
- Data: none, only gaps, one day, 6000 cells, 366 days with 29 February, twenty centuries, nonsense dates, one day twice, rows too long and too short, all zero, all alike, all under zero, 1e300 beside 1e-300, text among the numbers, emptied and made smaller while it is read, long German and Arabic names, week by language: tested.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, tap, a finger that rests and goes on, a touch elsewhere, scrolled under the lens: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, both directions, Escape, Tab back to where it was, the table: tested.
- Open and close: the lens alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; 390 and 320 px, a billion on a pane at 320 px.
- Glass and theme: light, dark, on a Panel, no WebGL2: pictures. Forced colours: cells keep theirs.
- Motion: the lens sampled on its way, and at once with reduced motion.
- React and the server: `edges.cjs`. Dates are plain days, so no time zone can move one.
## results
Judged 97 and 98; its three small repairs are in (one swatch where all are alike, the legend's words right to left, the note about UI SDK).
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean. scenes: ALL PASS (72 lines). edges: ALL PASS. shoot: ALL PASS for the three demos, pictures looked at, also with the lens over them.
Failed first and then repaired: a long name ran out of the pane; so did a billion at 320 px; the fade at the side was not there; Ctrl+Home on days went to the first Sunday and not to the first day.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
