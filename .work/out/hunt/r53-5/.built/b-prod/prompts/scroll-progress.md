Show at the top of my blog post how far the reader has come, counting the article alone and not the comments under it.

Use `GlassScrollProgress` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/scroll-progress.md (or `get_component` "scroll-progress" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-progress.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'

   // The whole page
   <GlassScrollProgress />

   // The article alone, under a bar of 56 px
   <GlassScrollProgress from="article" className="top-14" />

   // A box that scrolls
   <div className="relative">
     <div className="h-96 overflow-y-auto">…</div>
     <GlassScrollProgress className="absolute" />
   </div>
   ```

If I turn out to need one of these, use that instead and tell me:
- A text with headings one jumps between: use Table of Contents.
- A page that is on its way: use Top Loading Bar.
- Work with an end, such as an upload: use Progress.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
