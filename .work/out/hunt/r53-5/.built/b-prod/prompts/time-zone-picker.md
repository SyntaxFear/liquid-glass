Add a time zone field to my settings page that starts at the visitor's own time zone.

Use `GlassTimeZonePicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/time-zone-picker.md (or `get_component` "time-zone-picker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/time-zone-picker.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

   <GlassField name="zone">
     <GlassFieldLabel>Time zone</GlassFieldLabel>
     <GlassTimeZonePicker defaultValue="local" onValueChange={save} className="w-full" />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A time of day: use Time Picker.
- The country of an address: use Country Picker.
- Asking at all, where the visitor's own is right: the browser knows it.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
