Add a phone number field that starts at the visitor's country and gives me the number in international form.

Use `GlassPhoneInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/phone-input.md (or `get_component` "phone-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/phone-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

   <GlassField name="phone">
     <GlassFieldLabel>Phone</GlassFieldLabel>
     <GlassPhoneInput defaultCountry="GE" required className="w-full" />
     <GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError>
     <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- Making sure that a number is real: send it a code, and take that with OTP Input.
- Choosing a country and nothing else: use Country Picker.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
