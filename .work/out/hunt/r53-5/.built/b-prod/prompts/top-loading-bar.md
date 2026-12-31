Show a loading line at the top of the page whenever my router goes from one page to the next.

Use `GlassTopLoadingBar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/top-loading-bar.md (or `get_component` "top-loading-bar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/top-loading-bar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTopLoadingBar, createLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'

   // Once, outside of React:
   export const bar = createLoadingBar()

   // Once, near the root of your app:
   <GlassTopLoadingBar controller={bar} />

   // From anywhere, a promise or a router's events:
   const trips = await bar.track(fetchTrips())
   router.on('start', bar.start)
   router.on('end', bar.done)

   // Or where your router says it with a boolean:
   <GlassTopLoadingBar loading={navigation.state === 'loading'} />
   ```

If I turn out to need one of these, use that instead and tell me:
- One part of the page that is on its way: use Skeleton.
- Work someone has started and waits for: use Progress, or Action Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
