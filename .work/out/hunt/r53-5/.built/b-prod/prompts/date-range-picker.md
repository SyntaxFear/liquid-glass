Add the dates of a stay to my booking form, arrival and departure, two nights at least.

Use `GlassDateRangePicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/date-range-picker.md (or `get_component` "date-range-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-range-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDateRangePicker, type GlassDateRange } from '@/components/liquid-glass/glass-date-range-picker'
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   const [stay, setStay] = useState<GlassDateRange | null>(null)

   <GlassField name="stay">
     <GlassFieldLabel>Your stay</GlassFieldLabel>
     <GlassDateRangePicker value={stay} onValueChange={setStay} minDays={2} nights />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- One date: use Date Picker.
- Two dates that have nothing to do with each other: use two Date Pickers.
- A range that is always in view: use Calendar with `mode="range"`.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
