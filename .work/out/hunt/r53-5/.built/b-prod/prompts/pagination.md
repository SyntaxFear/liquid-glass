Page my list of orders, 20 on a page, with real links so that a page can be shared.

Use `GlassPagination` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/pagination.md (or `get_component` "pagination" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pagination.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassPagination } from '@/components/liquid-glass/glass-pagination'

   const [page, setPage] = useState(1)

   <GlassPagination total={118} pageSize={10} page={page} onPageChange={setPage} />
   ```

If I turn out to need one of these, use that instead and tell me:
- Steps in an order: use Stepper.
- Two to five views of the same thing: use Tabs.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
