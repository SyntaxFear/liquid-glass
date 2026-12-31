In the form for a new product, let the seller choose its category, three levels deep, with a search over all of them.

Use `GlassCascader` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/cascader.md (or `get_component` "cascader" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/cascader.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCascader } from '@/components/liquid-glass/glass-cascader'

   const places = [
     { value: 'europe', label: 'Europe', children: [
       { value: 'portugal', label: 'Portugal', children: [
         { value: 'lisbon', label: 'Lisbon' },
         { value: 'porto', label: 'Porto' },
       ] },
     ] },
   ]

   <GlassCascader aria-label="Place" options={places} value={place} onValueChange={setPlace} />
   ```

If I turn out to need one of these, use that instead and tell me:
- One list: use Select, or Combobox where it is long.
- Something to look through and work in, always in view: use Tree View.
- Commands: use Dropdown Menu, with its submenus.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
