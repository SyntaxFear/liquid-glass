Show the raw answer of our server on the order page so that support can open it, search it and copy a part.

Use `GlassJsonViewer` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/json-viewer.md (or `get_component` "json-viewer" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/json-viewer.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

   <GlassJsonViewer
     title="order.json"
     data={{ id: 4120, status: 'paid', items: [{ sku: 'LAMP-02', price: 48.5 }] }}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Code, or a short piece of JSON to be copied whole: use Code Block.
- Facts for everybody: use Description List or Table, with names in plain words.
- Folders, or a menu of pages: use Tree View.
- To change the data: use a form.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
