Show what our product can do as a board of tiles, with the main feature twice as large as the rest.

Use `GlassBentoGrid` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/bento-grid.md (or `get_component` "bento-grid" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/bento-grid.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'

   <GlassBentoGrid columns={4}>
     <GlassBentoTile across={2} down={2} title={<h3>The house</h3>} media={<img src="/house.jpg" alt="" />} />
     <GlassBentoTile title={<h3>Tonight</h3>}>…</GlassBentoTile>
     <GlassBentoTile title={<h3>Rating</h3>}>…</GlassBentoTile>
     <GlassBentoTile across={2} title={<h3>Bookings</h3>}>…</GlassBentoTile>
   </GlassBentoGrid>
   ```

If I turn out to need one of these, use that instead and tell me:
- Many things of one kind: use a List, a Table or Masonry Grid.
- Steps, or anything with an order: a later tile may stand before an earlier one.
- A row of figures: use a Stat group.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
