Add a pick-up time to my order form, every half hour from 09:00 to 18:00.

Use `GlassTimePicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/time-picker.md (or `get_component` "time-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/time-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

   <GlassField name="pickup">
     <GlassFieldLabel>Pick-up</GlassFieldLabel>
     <GlassTimePicker required min="09:00" max="18:00" step={15} />
     <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A time that belongs to a day: use Date Picker with `withTime`.
- A near time on a phone, roughly known: use Date Reel with `mode="time"`.
- How long something takes: use Duration Picker.
- A time zone: use Time Zone Picker.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
