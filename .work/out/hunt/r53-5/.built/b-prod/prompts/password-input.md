Add a new-password field to my sign-up form that can be shown, with a strength meter and my rules.

Use `GlassPasswordInput` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/password-input.md (or `get_component` "password-input" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/password-input.json https://liquidglasskit.vercel.app/r/field.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

   <GlassField name="password">
     <GlassFieldLabel>Password</GlassFieldLabel>
     <GlassPasswordInput required className="w-full" />
     <GlassFieldError match="valueMissing">Enter your password.</GlassFieldError>
   </GlassField>
   ```

If I turn out to need one of these, use that instead and tell me:
- A code that comes in a message, or a PIN: use OTP Input.
- Text that only looks secret, such as an API key to be copied: use Input Group with a Copy button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
