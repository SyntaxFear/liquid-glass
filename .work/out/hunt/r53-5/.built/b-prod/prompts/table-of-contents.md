Add a table of contents beside my articles that follows the heading being read.

Use `GlassTableOfContents` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/table-of-contents.md (or `get_component` "table-of-contents" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table-of-contents.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'

   <div className="flex gap-12">
     <div className="min-w-0 flex-1">
       {/* On a phone: a pill that floats over the text. */}
       <GlassTableOfContents variant="pill" className="lg:hidden" />
       <article>
         {/* The jump stops this far under the top: clear of a header, or of the pill. */}
         <h2 className="scroll-mt-20">Getting there</h2>
         …
       </article>
     </div>
     {/* On a wide screen: the list beside it. */}
     <GlassTableOfContents className="top-24 w-56 max-lg:hidden" />
   </div>
   ```

If I turn out to need one of these, use that instead and tell me:
- Going between pages: use Breadcrumb, Sidebar or Navigation Menu.
- Parts of which only one is shown at a time: use Tabs or Accordion.
- Steps that are done in order: use Stepper.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
