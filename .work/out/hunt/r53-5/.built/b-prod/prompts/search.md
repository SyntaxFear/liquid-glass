Add one search field that looks in my projects, files and people at once, each from its own request.

Use `GlassSearch` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/search.md (or `get_component` "search" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/search.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassSearch } from '@/components/liquid-glass/glass-search'

   <GlassSearch
     label="Search"
     placeholder="Search"
     className="w-full max-w-md"
     onAction={(item, layer) => open(layer.value, item.value)}
     layers={[
       {
         value: 'apps',
         label: 'Apps',
         icon: <LayoutGrid />,
         items: [
           { value: 'notes', label: 'Notes' },
           { value: 'quran', label: 'Quran' },
         ],
       },
       {
         value: 'people',
         label: 'People',
         icon: <Users />,
         items: [{ value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' }],
       },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Picking a value for a form: use Select.
- A handful of known actions: use Menu or Dropdown Menu.
- Running the commands of an app from the keyboard: use Command.
- Filtering one list of one kind of thing: a plain input does it. The layers are the point here.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
