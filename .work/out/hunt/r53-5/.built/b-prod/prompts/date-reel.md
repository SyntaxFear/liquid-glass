Add wheels for a day and a time to my "Send later" sheet, in steps of 5 minutes, never in the past.

Use `GlassDateReel` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/date-reel.md (or `get_component` "date-reel" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-reel.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'

   <GlassDateReel aria-label="Send at" defaultValue="2026-12-10T09:00" minuteStep={5} onValueChange={(value) => schedule(value)} />
   ```

If I turn out to need one of these, use that instead and tell me:
- A date people know by heart (a birthday) or one far off: typing it is quicker. Use Date Picker.
- Choosing a day by where it falls in the week or month: a calendar shows that, a wheel does not. Use Calendar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
