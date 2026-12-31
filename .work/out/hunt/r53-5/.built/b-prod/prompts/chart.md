Plot the visits of the last 30 days as a line, with last month behind it.

Use `GlassChart` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/chart.md (or `get_component` "chart" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'

   const months = [
     { month: '2026-01-01', lisbon: 212, porto: 148 },
     { month: '2026-02-01', lisbon: 268, porto: null },
     { month: '2026-03-01', lisbon: 241, porto: 190 },
   ]

   <GlassLineChart
     aria-label="Nights booked"
     data={months}
     x="month"
     series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]}
   />

   <GlassBarChart aria-label="Income" data={trips} x="trip" series={[{ key: 'total' }]} format={{ style: 'currency', currency: 'EUR' }} horizontal />

   <GlassDonutChart aria-label="Where guests come from" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }]} />

   <GlassSparkline data={[3, 5, 4, 8]} />
   ```

If I turn out to need one of these, use that instead and tell me:
- One number: use Stat.
- Exact figures to look up or compare one by one: use Table.
- How far a task has come: use Progress.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
