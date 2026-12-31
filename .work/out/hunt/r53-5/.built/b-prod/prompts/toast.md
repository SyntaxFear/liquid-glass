Show a toast when a note is archived, with Undo, and one when saving fails.

Use `GlassToaster` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/toast.md (or `get_component` "toast" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/toast.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

   // Once, near the root of your app.
   <GlassToaster />

   // From anywhere: a component, a server action's callback, plain code.
   toast('Event created')
   toast.success('Changes saved', { description: 'Friday at 10:00' })
   toast('Message archived', { action: { label: 'Undo', onAction: restore } })
   ```

If I turn out to need one of these, use that instead and tell me:
- A question that must be answered: use Dialog with `alert`. A toast leaves by itself.
- What is wrong with one field of a form: say it beside the field, where it stays.
- Every row checked or every key typed: the page leaning in marks a moment, and a moment that repeats is noise. Keep such toasts rare, or give the toaster `gather={false}`.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
