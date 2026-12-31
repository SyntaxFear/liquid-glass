Show our company as an org chart, with the teams folded in at first and a photo for each person.

Use `GlassOrgChart` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/org-chart.md (or `get_component` "org-chart" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/org-chart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'

   <GlassOrgChart
     aria-label="The house"
     items={[{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
       { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen' },
       { value: 'lena', label: 'Lena Vogt', description: 'Garden' },
     ] }]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Files, chapters, things inside things: use Tree View.
- Steps and questions: use Flow Diagram.
- People with several bosses: this is a tree, and each has one place in it.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
