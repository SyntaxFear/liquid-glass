Let people put their tasks in order by hand, with a finger and with the keyboard, and save the order.

Use `GlassSortableList` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/sortable-list.md (or `get_component` "sortable-list" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/sortable-list.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'

   const [stops, setStops] = useState([
     { value: 'cafe', label: 'Café on the square', icon: <CoffeeIcon />, trailing: '30 min' },
     { value: 'tram', label: 'Tram 28', icon: <TramIcon />, trailing: '25 min' },
     { value: 'ferry', label: 'Ferry to Cacilhas', icon: <FerryIcon />, trailing: '20 min' },
   ])

   <GlassSortableList
     aria-label="Stops of the day"
     items={stops}
     onItemsChange={(next, move) => {
       setStops(next)
       save(move.value, move.to.index)
     }}
     className="max-w-80"
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- An order that follows from the data, by date or by price: use Data Table.
- Work that moves through stages: use Kanban, which is made of these lists.
- Things inside things: use Tree View.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
