Show how many guests come in each hour of the week as a heatmap, with the closed hours left empty.

Use `GlassHeatmap` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/heatmap.md (or `get_component` "heatmap" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/heatmap.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'

   <GlassHeatmap
     aria-label="Guests by the hour"
     rows={['Mon', 'Tue', 'Wed']}
     columns={['9:00', '10:00', '11:00']}
     data={[[4, 12, 30], [0, 9, 22], [null, null, 18]]}
   />

   <GlassHeatmapDays aria-label="Runs" data={[{ date: '2026-10-12', value: 5 }]} missing={0} />
   ```

If I turn out to need one of these, use that instead and tell me:
- One thing over time, or sizes to compare: use Chart. A length is read off better than a colour.
- Numbers that are looked up one by one: use Table.
- Picking a day: use Calendar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
