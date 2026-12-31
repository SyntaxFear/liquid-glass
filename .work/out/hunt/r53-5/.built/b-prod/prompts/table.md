Show my invoices in a table with number, date, customer and amount, that reads well on a phone.

Use `GlassTable` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/table.md (or `get_component` "table" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/table.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

   <GlassTable stickyHeader className="max-h-96">
     <GlassTableCaption>Paid in December</GlassTableCaption>
     <GlassTableHeader>
       <GlassTableRow>
         <GlassTableHead>Guest</GlassTableHead>
         <GlassTableHead numeric>Total</GlassTableHead>
       </GlassTableRow>
     </GlassTableHeader>
     <GlassTableBody>
       {bookings.map((b) => (
         <GlassTableRow key={b.id} selected={b.id === current}>
           <GlassTableCell>{b.guest}</GlassTableCell>
           <GlassTableCell numeric>{b.total}</GlassTableCell>
         </GlassTableRow>
       ))}
     </GlassTableBody>
   </GlassTable>
   ```

If I turn out to need one of these, use that instead and tell me:
- Rows to sort, filter, choose or page through: use Data Table, which is made of these parts.
- The facts about one thing: use Description List.
- Laying out a page: a table says to a screen reader that it is one.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
