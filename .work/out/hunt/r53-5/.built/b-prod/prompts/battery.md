Show the battery of each of my four sensors at the end of its row, with a bolt on the one that is charging.

Use `GlassBattery` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/battery.md (or `get_component` "battery" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/battery.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBattery } from '@/components/liquid-glass/glass-battery'

   <GlassBattery value={80} aria-label="Phone, battery" />

   <GlassBattery size="lg" value={64} charging label="Phone" />

   // What the browser says goes up to 1:
   <GlassBattery value={battery.level} max={1} charging={battery.charging} label="This laptop" />
   ```

If I turn out to need one of these, use that instead and tell me:
- Any other reading on a scale: use Gauge.
- Work that gets done: use Progress Circle.
- What a disk is full of: use Storage Meter.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
