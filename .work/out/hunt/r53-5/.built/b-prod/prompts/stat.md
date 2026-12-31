Show revenue, orders and refunds of this month at the top of my dashboard, each against last month.

Use `GlassStat` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/stat.md (or `get_component` "stat" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/stat.json https://liquidglasskit.vercel.app/r/chart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
   import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

   <GlassStatGroup aria-label="This month">
     <GlassStat label="Nights booked" value={962} change={0.124} note="from last month" />
     <GlassStat label="Income" value={80310} format={{ style: 'currency', currency: 'EUR' }} />
     <GlassStat label="Cancelled" value={31} change={-0.08} goodWhen="down" />
     <GlassStat label="Guests" value={612} chart={<GlassSparkline data={weeks} area />} />
   </GlassStatGroup>
   ```

If I turn out to need one of these, use that instead and tell me:
- How a figure went over time, to be read off: use Chart. A Sparkline beside a Stat only shows its shape.
- A number that makes a show of itself on a landing page: use Number Ticker.
- Many figures to compare: use Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
