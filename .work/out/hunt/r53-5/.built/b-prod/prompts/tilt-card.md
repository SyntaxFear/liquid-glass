Show a concert ticket on a card that leans under the pointer, with its title floating above it.

Use `GlassTiltCard` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/tilt-card.md (or `get_component` "tilt-card" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tilt-card.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'

   <GlassTiltCard className="w-72 p-5">
     <GlassTiltLayer depth={40}>
       <h3>Night at the opera</h3>
     </GlassTiltLayer>
     <p>Row 4, seat 12</p>
   </GlassTiltCard>
   ```

If I turn out to need one of these, use that instead and tell me:
- Cards that are read or filled in one after the other: a Card that lies still is calmer.
- A long list or a table of cards.
- To say that something can be pressed: give it a button or a link.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
