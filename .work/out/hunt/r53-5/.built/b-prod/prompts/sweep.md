Turn the whole page behind a band of colour when someone presses Open the app, and show the dashboard behind it.

Use `sweepPage` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/sweep.md (or `get_component` "sweep" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sweep.json https://liquidglasskit.vercel.app/r/button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassButton } from '@/components/liquid-glass/glass-button'
   import { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'

   function open(button: Element) {
     const work = router.preloadRoute({ to: '/app' })      // what the page waits on
     const change = () => router.navigate({ to: '/app' })  // what turns it
     // false: nothing plays here (reduced motion, no WebGL, no view transitions).
     if (!sweepPage({ ...sweepFrom(button), work, change })) work.then(change)
   }

   <GlassButton onClick={(event) => open(event.currentTarget)}>Open the app</GlassButton>
   ```

If I turn out to need one of these, use that instead and tell me:
- Every link and every tab: it takes the whole screen for two seconds. Ordinary navigation just navigates.
- Something that changes a part of the page: a Dialog, a Popover or an Accordion opens where it is.
- News nobody asked for: that is Toast. Its page leans in the same way, and stays the same page.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
