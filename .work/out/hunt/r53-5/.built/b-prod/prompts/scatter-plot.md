Show whether houses cost less the farther they are from the centre, a point each, with a colour and a shape for each part of town.

Use `GlassScatterPlot` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/scatter-plot.md (or `get_component` "scatter-plot" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scatter-plot.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'

   const houses = [
     { km: 2.4, price: 140, name: 'Mill House', place: 'In town' },
     { km: 0.9, price: 210, name: 'Pier House', place: 'By the water' },
     { km: 7.8, price: 65, name: 'Summit House', place: 'In the hills' },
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
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One number over time: use Chart with a line.
- One number for each of a few things: use Chart with bars, for lengths are easier to compare.
- So many points that they lie on each other everywhere: count them in squares with Heatmap.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
