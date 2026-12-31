Show our 40,000 customers in one list that scrolls smoothly, and load the next ones as I get to the end.

Use `GlassVirtualList` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/virtual-list.md (or `get_component` "virtual-list" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/virtual-list.json https://liquidglasskit.vercel.app/r/item.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassItem } from '@/components/liquid-glass/glass-item'
   import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
   import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'

   const orders = Array.from({ length: 5000 }, (_, i) => ({ id: i, name: `Order ${i + 1}`, number: `#${i + 1}` }))

   <GlassVirtualList aria-label="Orders" items={orders} itemKey={(order) => order.id} className="h-96">
     {(order) => <GlassItem title={order.name} meta={order.number} />}
   </GlassVirtualList>

   // To a row, by its place:
   const [list] = useState(createVirtualListController)

   <GlassVirtualList aria-label="Orders" controller={list} items={orders}>{(order) => <GlassItem title={order.name} />}</GlassVirtualList>
   <GlassSoftButton onClick={() => list.scrollTo(4999, { align: 'center' })}>To number 5000</GlassSoftButton>
   ```

If I turn out to need one of these, use that instead and tell me:
- Some hundreds of rows: use Item's group, which the browser can search and print.
- Columns to sort and to turn the pages of: use Data Table.
- Choosing one of them: use Listbox.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
