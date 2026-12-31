Add a due date to my task form that can be typed or picked, and cannot be in the past.

Use `GlassDatePicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/date-picker.md (or `get_component` "date-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/date-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { addDays } from '@ui-sdk/react/date'
   import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

   <GlassField name="due">
     <GlassFieldLabel>Due</GlassFieldLabel>
     <GlassDatePicker required presets={[{ label: 'Tomorrow', value: (today) => addDays(today, 1) }]} />
     <GlassFieldError match="valueMissing">Choose a date.</GlassFieldError>
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A near day and time on a phone, roughly known: use Date Reel.
- From one day to another: use Date Range Picker.
- A month that is always in view: use Calendar.
- A whole month: use Month Picker.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
