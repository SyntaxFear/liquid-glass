Draw how an order goes from the click to the parcel, with the question whether it is in stock, as a flow diagram.

Use `GlassFlowDiagram` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/flow-diagram.md (or `get_component` "flow-diagram" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/flow-diagram.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'

   <GlassFlowDiagram
     aria-label="An order"
     data={[
       { from: 'Order', to: 'In stock?' },
       { from: 'In stock?', to: 'Pack', label: 'Yes' },
       { from: 'In stock?', to: 'Reorder', label: 'No' },
       { from: 'Reorder', to: 'In stock?' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One step after the other, and no question: use Stepper, or Timeline where they have dates.
- How much goes where: use Sankey Chart.
- Who reports to whom: use Org Chart.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
