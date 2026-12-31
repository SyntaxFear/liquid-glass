Show the price of coffee by day as candles, with its mean over the last eight days as a line.

Use `GlassCandlestickChart` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/candlestick-chart.md (or `get_component` "candlestick-chart" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/candlestick-chart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'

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
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One price a day: use Chart with a line.
- Many years by day: put the days of a week or a month together first.
- For people who do not know candles: use Chart with an area.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
