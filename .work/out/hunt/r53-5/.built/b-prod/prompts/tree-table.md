Show our budget as a table where I can open each department and see what its total is made of.

Use `GlassTreeTable` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/tree-table.md (or `get_component` "tree-table" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tree-table.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'

   const columns: GlassTreeTableColumn<Post>[] = [
     { accessor: 'name', header: 'Name' },
     { accessor: 'spent', header: 'Spent', align: 'end', cell: (post) => money(post.spent) },
   ]

   <GlassTreeTable
     aria-label="Budget"
     columns={columns}
     data={[{ id: 'travel', name: 'Travel', spent: 1080, children: [{ id: 'trains', name: 'Trains', spent: 284 }] }]}
     defaultExpanded={['travel']}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Names alone: use Tree View, where they can be moved and renamed too.
- Rows that are all alike, to sort and to filter: use Data Table.
- A few rows that open on a text: use Accordion.
- More than a few hundred rows open at once: let them come with `loadChildren`, or use the pages of Data Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
