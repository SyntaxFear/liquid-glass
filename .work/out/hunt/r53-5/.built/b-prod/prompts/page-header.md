Give the page of a trip a header with a way back, a large title and a Book button, that turns into a slim glass bar when I scroll.

Use `GlassPageHeader` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/page-header.md (or `get_component` "page-header" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/page-header.json https://liquidglasskit.vercel.app/r/button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
   import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

   <main className="px-4">
     <GlassPageHeader
       title="Svaneti"
       description="Six days on foot, from Mestia to Ushguli."
       back={<GlassPageHeaderBack href="/trips">Trips</GlassPageHeaderBack>}
       actions={<GlassSoftButton size="lg">Share</GlassSoftButton>}
     />
     …
   </main>
   ```

If I turn out to need one of these, use that instead and tell me:
- The links of a whole site: use Navbar.
- What is selected in a list and can be moved or deleted: use Action Bar.
- A dialog or a sheet: they have a title of their own.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
