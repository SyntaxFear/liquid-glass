Make a full-width clock with seconds for the screen in our lobby, over a photo.

Use `GlassFlipClock` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/flip-clock.md (or `get_component` "flip-clock" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/flip-clock.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'

   <GlassFlipClock seconds aria-label="Local time" />

   // Somewhere else, in twenty-four hours, with its name under it:
   <GlassFlipClock label="Tokyo" timeZone="Asia/Tokyo" hour12={false} />

   // As wide as its place, and as large as that makes it:
   <GlassFlipClock className="w-full" />
   ```

If I turn out to need one of these, use that instead and tell me:
- The time until something: use Number Ticker with `until`.
- A face with hands: use Analog Clock.
- Several places in a list: use World Clock.
- Measuring a time: use Stopwatch.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
