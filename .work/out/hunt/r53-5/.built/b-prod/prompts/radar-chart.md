Show what guests say of two houses, out of ten for quiet, kitchen, beds and garden, as a radar chart.

Use `GlassRadarChart` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/radar-chart.md (or `get_component` "radar-chart" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/radar-chart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'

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
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Which is the largest: use Chart with bars. A length is read off better than a distance from a middle.
- Measures of different kinds, such as a price and a distance: use Table.
- More than three shapes: they hide each other. Use a chart for each.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
