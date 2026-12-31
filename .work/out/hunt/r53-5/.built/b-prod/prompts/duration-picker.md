Let people set how long their workout rest is, between 30 seconds and 5 minutes, in steps of 5 seconds.

Use `GlassDurationPicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/duration-picker.md (or `get_component` "duration-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/duration-picker.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'

   const MINUTE = 60_000

   <GlassDurationPicker aria-label="Cook for" defaultValue={45 * MINUTE} step={5} onValueChange={setTime} />

   // Minutes and seconds, from half a minute to ten:
   <GlassDurationPicker aria-label="Rest" units={['minutes', 'seconds']} min={0.5 * MINUTE} max={10 * MINUTE} />
   ```

If I turn out to need one of these, use that instead and tell me:
- A time of day: use Time Picker, or Date Reel with `mode="time"`.
- From one day to another: use Date Range Picker.
- Three or four usual lengths: use Toggle Group or Choice Card.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
