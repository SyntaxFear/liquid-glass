---
slug: candlestick-chart
title: Candlestick Chart
name: GlassCandlestickChart
file: glass-candlestick-chart.tsx
kind: lists
after: chart
sdk: none
---
## decided
Four numbers a row that belong together: where a price began, where it ended, and how far it went both ways. Lines would show four lines that cross; a candle shows the day.

| Piece | Part |
| --- | --- |
| scale, names of days, the lines behind, their moves | Chart's `layOut` (`bands`), `useNames`, `Axis`, `useAxis` |
| the tall lens, the pane, the pointer, the finger, the keys | Chart's `ReadingGlass` with `RIM`, `useReading` |
| going over to new prices, coming in from the first on | Chart's `useMoves`, and its way of drawing a line |
| colours, writing of numbers, the empty state, the table | Chart's own |

Glass: the lens and the pane, only while it is read. The candles are four SVG paths, however many there are.
Open, and decided: up is hollow and down is filled, so the colours are not needed; `upTone` and `downTone` for places where red is good news; rows stand one after the other, so a weekend leaves no hole; the scale begins where the prices do, for a price has no foot; the highest and the lowest are never inside the body, whatever the data says; one that closed where it opened is a line across; the change is from the opening to the closing price of the same row. Bodies thinner than 5 px are all filled.
## page
```ts
{
    slug: 'candlestick-chart',
    group: 'components',
    title: 'Candlestick Chart',
    name: 'GlassCandlestickChart',
    description: 'A price over time: where each day opened and closed, and how far it went. A pane of clear glass stands over a day, and beside it roll its four prices.',
    verb: 'Trade',
    signature: 'Hollow for up and filled for down, so it is read without the colours too.',
    hero: 'glass-candlestick-chart-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'A price that moves within a day, a week or a month: a share, a currency, a room.',
          'Where how far it went matters as much as where it ended.',
          'Up to one candle for every 4 px of width: three months by day in a wide place.',
        ],
        avoid: [
          'One price a day: use Chart with a line.',
          'Many years by day: put the days of a week or a month together first.',
          'For people who do not know candles: use Chart with an area.',
        ],
      },
      { type: 'install', item: 'candlestick-chart' },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'

const days = [
  { day: '2026-10-01', open: 212, high: 218, low: 209, close: 216 },
  { day: '2026-10-02', open: 216, high: 217, low: 204, close: 206 },
  { day: '2026-10-05', open: 206, high: 213, low: 205, close: 211 },
]

<GlassCandlestickChart
  aria-label="Coffee, price by day"
  data={days}
  x="day"
  format={{ style: 'currency', currency: 'USD' }}
/>`,
      },
      {
        type: 'p',
        text: 'The body goes from the opening to the closing price, and the thin line through it from the lowest to the highest. Hollow closed higher than it opened, filled lower. Rows stand one after the other, so days with no trade leave no hole; a row with no opening or closing price leaves one. The scale begins where the prices do. Needs UI SDK\'s packages (`@ui-sdk/core` and `@ui-sdk/react`).',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-candlestick-chart-range', title: 'Weeks or months, and a line of your own' },
      {
        type: 'p',
        text: 'New rows go to their places on a spring, from the shape the old ones had. What you return from `children` is drawn over the candles in SVG: it is given `x(index)`, `y(price)` and the edges of the drawing.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'data', type: 'Row[]', description: 'The rows, from the earliest to the latest, each with its `open`, `high`, `low` and `close`.' },
          { name: 'x', type: 'keyof Row | (row) => string | number | Date', description: 'What a row is of: a day as `2026-10-16`, with a time or without, a Date, or a name.' },
          { name: 'upTone', type: 'GlassChartTone', default: "'green'", description: 'The colour of a row that closed higher than it opened, or the same.' },
          { name: 'downTone', type: 'GlassChartTone', default: "'red'", description: 'The colour of a row that closed lower.' },
          { name: 'openLabel, highLabel, lowLabel, closeLabel', type: 'string', default: "'Open', 'High', 'Low', 'Close'", description: 'What the prices are called, on the pane and in the table.' },
          { name: 'changeLabel', type: 'string', default: "'Change'", description: 'What the way from the opening to the closing price is called, in per cent.' },
          { name: 'format', type: 'NumberFormatOptions | (value) => string', description: 'How prices are written. With options, the scale shortens its own.' },
          { name: 'xFormat', type: '(x) => string', description: 'How a row\'s name is written. Dates are written by the language on their own.' },
          { name: 'locale', type: 'string', default: '<html lang>', description: 'The language of numbers and dates.' },
          { name: 'min, max', type: 'number', description: 'The scale takes in at least these prices. They never cut the data.' },
          { name: 'height', type: 'number', default: '240', description: 'How tall it is with its axis, in px. The width is that of its place.' },
          { name: 'children', type: '(plot) => ReactNode', description: 'SVG of your own over the candles, as in Chart: a mean, a line at a price.' },
          { name: 'xLabel', type: 'string', description: 'What the rows are of (`Day`), for the table a screen reader has.' },
          { name: 'empty', type: 'ReactNode', default: "'Nothing here'", description: 'What is said when no row has a price.' },
          { name: 'active', type: 'number | null', description: 'The row that is read, by its place in `data`; `defaultActive` for the first one, `onActiveChange` to know.' },
          { name: 'className', type: 'string', description: 'On the whole: its width.' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'It brings its prices as a table for screen readers. Give it an `aria-label`: it names the table and the chart.',
          'It is one stop for Tab and is read as a slider: the arrow keys go from row to row and say its prices, Page Up and Page Down go by a tenth, Home and End to the ends, Escape puts the lens away.',
          'On a touch screen a tap reads and stays, and a finger that goes sideways reads along; one that goes up or down scrolls the page.',
          'Up and down differ in hollow and filled, and not only in colour. Bodies thinner than 5 px are all filled: there only the pane and the table say it.',
          'With reduced motion the candles fade in and the lens is at each one at once. Without WebGL2 the lens is a plain ring, and the pane beside it a frosted one.',
        ],
      },
    ],
  },
```
## item
```ts
{ name: 'candlestick-chart', title: 'GlassCandlestickChart', description: 'Trade: a price over time as candles, hollow for up and filled for down, on the scale of GlassChart and read with its lens. Needs @ui-sdk/core and @ui-sdk/react.', entries: [liquid('glass-candlestick-chart.tsx')], dependencies: ['@ui-sdk/core'] },
```
## change
```ts
{ kind: 'new', page: 'candlestick-chart', text: 'Candlestick Chart: where a price opened and closed each day and how far it went, read with the lens of Chart.' },
```
## task
Show the price of coffee by day as candles, with its mean over the last eight days as a line.
## also
ohlc|candles|stock chart|trading chart|price chart|kline
## skill
| Trade | a price with where it opened, closed and how far it went | `GlassCandlestickChart` | `candlestick-chart` |
## imports
| `GlassCandlestickChart` | `glass-candlestick-chart` | `data` (`open`, `high`, `low`, `close`), `x`, `format`, `upTone`, `downTone`, `min`, `max`, `children`, `active` |
## agents
- `glass-candlestick-chart.tsx` (trade): candles on Chart's own scale and axis (`layOut` with `bands`, `Axis`). Four paths for all candles, whatever is asked for; up is hollow and down is filled, and that stays, for it is what tells them apart without colour. The lines stop at the body, or a hollow one would have a line through it.
## index
export { GlassCandlestickChart, type GlassCandle, type GlassCandlestickChartProps } from './glass-candlestick-chart'
## shared
`glass-chart.tsx`, in commits of their own: `useNames` (what was inside GlassChart, word for word) and `DRAW` are exported; `bands` without a `mark` lets the scale begin where the values do; `ReadingGlass` sees the drawing inside a Dialog, a Sheet or a Popover, where it was flat grey (Chart, Donut and Heatmap get this too), and values that lie under a row go over it only where they do not pass the top. After the judges: a price that never moved has room on both sides and no zero, money on a scale has both its digits, no word on the pane is cut by a hair. Chart's four demos measured the same before and after.
## edges
- The value: `active` refused, 80 ms late, a row that is not there, given at first: tested.
- Data: none, only gaps, one row, a gap, no highest or lowest, the two the wrong way round, opened at nothing, all alike, under zero, 1e300 beside 1e-300, text, NaN and Infinity, one day twice, days that do not exist, 3,000 rows, min over max, made fewer and emptied while it is read, eight digits with cents and a long word at 320 px: tested.
- In a form: does not apply, it sets nothing.
- Pointer and finger: mouse, tap, a finger that goes sideways, a touch elsewhere: tested. A second finger and a pen: Chart's code, not tried again here.
- Keyboard and screen reader: every key, Escape, Tab back to where it was, what is said, the table: tested.
- Open and close: the lens alone; Escape goes no further while it is there (Chart's).
- Where it stands: `edges.cjs`; in a Dialog, a Sheet and a Popover the candle is found inside the lens by its colour, light and dark; 390 and 320 px, right to left.
- Glass and theme: light, dark, no WebGL2: pictures, also with the lens.
- Motion: sampled on its way, turned round half way, at once with reduced motion.
- React and the server: `edges.cjs`. Written days are read in UTC on both sides.
## results
CHECK PASS, CONSISTENT, HOOKS PASS, tsc clean but for dialog-lab. scenes: ALL PASS. edges: ALL PASS. shoot: ALL PASS for both demos, pictures looked at.
Ten breaks put in on purpose made 16 lines fail here and 1 in the Funnel's test.
Where there is less than a px a candle, those that went up lie over those that went down: the page says to put days together first.
Not tried, for it cannot be here: Safari, Firefox, a real phone, a real screen reader, smoothness on a real screen.
