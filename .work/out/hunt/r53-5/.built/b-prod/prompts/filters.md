Let people narrow the orders by status, amount and date, and keep the conditions in the address.

Use `GlassFilters` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/filters.md (or `get_component` "filters" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/filters.json https://liquidglasskit.vercel.app/r/data-table.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
   import { applyFilters, GlassFilters, type GlassFilter, type GlassFilterField } from '@/components/liquid-glass/glass-filters'

   const fields: GlassFilterField<Order>[] = [
     { id: 'customer', label: 'Customer' },
     { id: 'status', label: 'Status', type: 'options', options: [{ value: 'paid', label: 'Paid' }, { value: 'due', label: 'Due' }] },
     { id: 'total', label: 'Total', type: 'number', format: { style: 'currency', currency: 'USD' } },
     { id: 'placed', label: 'Placed', type: 'date' },
   ]

   const [filters, setFilters] = useState<GlassFilter[]>([])
   const shown = useMemo(() => applyFilters(orders, filters, fields), [orders, filters])

   <GlassFilters fields={fields} value={filters} onValueChange={setFilters} results={shown.length} total={orders.length} />
   <GlassDataTable columns={columns} data={shown} aria-label="Orders" />
   ```

If I turn out to need one of these, use that instead and tell me:
- Two or three fixed choices: use Chip, pressed or not.
- A word to look for in every column: the filter field of Data Table is enough.
- A whole form of settings that are always there: use Field in a Sheet.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
