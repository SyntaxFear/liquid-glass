Put a clock with a second hand on our welcome screen, and under it two small ones for Tokyo and New York.

Use `GlassAnalogClock` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/analog-clock.md (or `get_component` "analog-clock" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/analog-clock.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'

   <GlassAnalogClock seconds aria-label="Local time" />

   // Somewhere else, with its name under it:
   <GlassAnalogClock label="Tokyo" timeZone="Asia/Tokyo" size="md" />

   // A moment of yours, in a width of yours:
   <GlassAnalogClock at="2026-10-16T09:00Z" className="w-52" />
   ```

If I turn out to need one of these, use that instead and tell me:
- More places than fit in a row: use World Clock.
- Read from afar, or to the second: use Flip Clock.
- Choosing a time: use Time Picker.
- Measuring one: use Stopwatch.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
