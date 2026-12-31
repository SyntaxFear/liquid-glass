Let an admin move people from everybody in the company into a project team, with a search over both lists.

Use `GlassTransferList` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/transfer-list.md (or `get_component` "transfer-list" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/transfer-list.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'

   <GlassTransferList
     aria-label="Columns of the report"
     options={[
       { value: 'name', label: 'Name' },
       { value: 'city', label: 'City' },
       { value: 'total', label: 'Total' },
     ]}
     value={columns}
     onValueChange={setColumns}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A few of a few: use Checkbox, or Listbox with `multiple`.
- Little room: use Multi Select.
- Putting things in an order: use Sortable List.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
