When there are no projects yet, say so in the empty list, with a button to create the first one.

Use `GlassEmptyState` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/empty-state.md (or `get_component` "empty-state" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/empty-state.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'

   <GlassEmptyState
     title="No trips yet"
     actions={
       <>
         <GlassEmptyStateAction onClick={plan}>Plan a trip</GlassEmptyStateAction>
         <GlassEmptyStateAction variant="quiet" asChild><a href="/import">Import a booking</a></GlassEmptyStateAction>
       </>
     }
   >
     The ones you plan stand here, the next one first.
   </GlassEmptyState>

   // In a table, a card or an open list:
   <GlassEmptyState size="sm" kind="search" title="Nothing matches" />
   ```

If I turn out to need one of these, use that instead and tell me:
- Something that is on its way: use Skeleton or Spinner.
- A failure beside things that are there: use Alert.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
