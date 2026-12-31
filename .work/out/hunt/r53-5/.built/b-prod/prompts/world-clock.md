Show on our contact page what time it is in our three offices and whether that is today or tomorrow there.

Use `GlassWorldClock` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/world-clock.md (or `get_component` "world-clock" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/world-clock.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'

   <GlassWorldClock
     aria-label="Our offices"
     cities={[
       { timeZone: 'America/New_York' },
       { timeZone: 'Asia/Kolkata', name: 'Mumbai' },
     ]}
   />

   // At a moment of yours, measured from London:
   <GlassWorldClock aria-label="The call" at="2026-10-16T09:00Z" home="Europe/London" cities={cities} />
   ```

If I turn out to need one of these, use that instead and tell me:
- Choosing a time: use Time Picker.
- The time until something: use Number Ticker with `until`.
- What happens at which hour: use Event Calendar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
