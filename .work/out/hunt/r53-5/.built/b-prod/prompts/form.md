Build my sign-up form with name, email and password, where an email that is taken is said under its field.

Use `GlassForm` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/form.md (or `get_component` "form" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/form.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
   import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
   import { GlassInput } from '@/components/liquid-glass/glass-input'

   <GlassForm
     onSubmit={async ({ email }: { email: string }) => {
       const answer = await join(email)
       if (answer.taken) return { email: 'That address has an account.' }
     }}
   >
     <GlassField name="email">
       <GlassFieldLabel>Email</GlassFieldLabel>
       <GlassInput type="email" required className="w-full" />
       <GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError>
     </GlassField>
     <GlassFormMessage sent="You are in." />
     <GlassFormSubmit pendingLabel="Joining" successLabel="Joined">Join</GlassFormSubmit>
   </GlassForm>
   ```

If I turn out to need one of these, use that instead and tell me:
- One action with nothing to fill in: use Action Button.
- Settings that apply as they are changed: use Field in rows.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
