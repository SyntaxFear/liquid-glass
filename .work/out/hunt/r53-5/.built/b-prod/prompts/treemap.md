Show where the money of a month went as tiles, in groups for house, food, travel and rest, each with a colour.

Use `GlassTreemap` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/treemap.md (or `get_component` "treemap" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/treemap.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

   const spent = [
     { label: 'House', children: [{ label: 'Rent', value: 1150 }, { label: 'Power', value: 140 }] },
     { label: 'Food', children: [{ label: 'Market', value: 420 }, { label: 'Coffee', value: 64 }] },
   ]

   <GlassTreemap
     aria-label="Spent in October"
     data={spent}
     valueLabel="Spent"
     format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Up to six parts: use Chart as a donut, which is easier to compare.
- Numbers that have to be compared closely: use Chart with bars, for lengths are read better than areas.
- Numbers under zero: a tile cannot be less than nothing.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
