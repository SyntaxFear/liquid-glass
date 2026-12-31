Show on the billing page that the last payment failed, with a button to update the card.

Use `GlassAlert` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/alert.md (or `get_component` "alert" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/alert.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'

   <GlassAlert tone="orange" title="Your passport ends in April">
     Georgia lets you in until the day it ends.
   </GlassAlert>

   <GlassAlert
     tone="red"
     title="The payment did not go through"
     actions={<GlassAlertAction onClick={retry}>Try again</GlassAlertAction>}
     open={failed}
     onOpenChange={setFailed}
     dismissible
   >
     The bank turned the card down.
   </GlassAlert>
   ```

If I turn out to need one of these, use that instead and tell me:
- News that may go by itself: use Toast.
- A question that must be answered first: use Dialog.
- News for everybody, across the whole page: use Banner.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
