Build the orders page: a table that sorts, searches, picks rows and pages through my data.

Use `GlassDataTable` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/data-table.md (or `get_component` "data-table" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/data-table.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
   import { GlassDataTable, type GlassDataTableColumn } from '@/components/liquid-glass/glass-data-table'

   const columns: GlassDataTableColumn<Order>[] = [
     { accessor: 'customer', header: 'Customer', sortable: true },
     { accessor: 'placed', header: 'Placed', sortable: true, hideable: true, cell: (order) => day(order.placed) },
     { accessor: 'total', header: 'Total', sortable: true, align: 'end', cell: (order) => money(order.total) },
   ]

   <GlassDataTable
     aria-label="Orders"
     columns={columns}
     data={orders}
     filterable
     selectable
     selectionActions={(ids, clear) => (
       <GlassButtonGroupItem onClick={() => archive(ids).then(clear)}>Archive</GlassButtonGroupItem>
     )}
     pageSize={10}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A few rows that are only read: use Table.
- Choosing one thing from a list: use Listbox or Combobox.
- Conditions built up piece by piece: put Filters over it.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
