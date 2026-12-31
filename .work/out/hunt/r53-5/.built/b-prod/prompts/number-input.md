Add a guests field to my booking form, from 1 to 8, with minus and plus.

Use `GlassNumberInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/number-input.md (or `get_component` "number-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'

   <GlassField name="guests">
     <GlassFieldLabel>Guests</GlassFieldLabel>
     <GlassNumberInput defaultValue={2} min={1} max={12} />
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A rough value out of a range, where the exact figure matters less: use Slider.
- Digits that are not an amount (a card, a postcode, a code): use Input with `inputMode="numeric"`.
- A date or a time: use Date Picker or Time Picker.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
