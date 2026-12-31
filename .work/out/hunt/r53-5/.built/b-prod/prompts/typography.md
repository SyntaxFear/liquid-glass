Style the Markdown of my blog posts: headings, lists, quotes, code and pictures.

Use `GlassTypography` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/typography.md (or `get_component` "typography" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/typography.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'

   <GlassProse asChild>
     <article>
       <Markdown>{post.body}</Markdown>
     </article>
   </GlassProse>

   <GlassHeading level={1}>Three days in Lisbon</GlassHeading>
   <GlassText size="lg" tone="quiet">What we ate, and where.</GlassText>
   <GlassText>
     Leave <GlassMark>before noon</GlassMark>, says <GlassLink href="/map">the map</GlassLink>.
   </GlassText>
   <GlassBlockquote by="Lena Fischer">Take the last ferry.</GlassBlockquote>
   ```

If I turn out to need one of these, use that instead and tell me:
- HTML your visitors have written: `GlassRichText` of the Rich Text Editor cleans it first, and wears the same prose.
- Code of more than a word or two: use Code Block.
- A table to sort or scroll under its header: use Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
