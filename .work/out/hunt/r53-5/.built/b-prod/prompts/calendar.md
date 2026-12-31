Show a month where people choose the day of their visit, with the days we are closed turned off.

Use `GlassCalendar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/calendar.md (or `get_component` "calendar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/calendar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'

   const [day, setDay] = useState<string | null>('2026-10-16')

   <GlassCalendar value={day} onValueChange={setDay} aria-label="Delivery day" />
   ```

If I turn out to need one of these, use that instead and tell me:
- A date in a form: use Date Picker, or Date Range Picker for two. They open this calendar and can be typed in.
- A near day and a time, roughly known: use Date Reel.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
