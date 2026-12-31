Add a field for a number plate that writes the dashes by itself and does not send one that is not whole.

Use `GlassMaskedInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/masked-input.md (or `get_component` "masked-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/masked-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

   <GlassField name="plate">
     <GlassFieldLabel>Number plate</GlassFieldLabel>
     <GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" />
     <GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError>
     <GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError>
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A telephone number: use Phone Input. A payment card: Credit Card Input. A date or a time: Date Picker, Time Picker.
- A code that was just sent to somebody: use OTP Input, a cell for each character.
- A shape that has exceptions. Take any text and check it afterwards; a field that refuses a right answer is worse than none.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
