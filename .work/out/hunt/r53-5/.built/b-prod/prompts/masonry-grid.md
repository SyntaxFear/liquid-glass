Show our guests' letters, short and long, in columns that close up without gaps.

Use `GlassMasonryGrid` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/masonry-grid.md (or `get_component` "masonry-grid" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/masonry-grid.json https://liquidglasskit.vercel.app/r/card.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
   import { GlassPanel } from '@/components/liquid-glass/glass-panel'

   <GlassMasonryGrid>
     {letters.map((letter) => (
       <GlassPanel key={letter.id} className="p-5">{letter.text}</GlassPanel>
     ))}
   </GlassMasonryGrid>
   ```

If I turn out to need one of these, use that instead and tell me:
- Things that are compared, or looked for by their order: use a List or a Table.
- Things that are all as high as each other: a plain grid does that.
- A few different things whose size you choose: use Bento Grid.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
