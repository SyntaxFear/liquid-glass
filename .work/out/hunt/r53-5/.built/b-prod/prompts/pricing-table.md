Show the plans of an app side by side: a price by the month or the year, what is in each, and a button to take one.

Use `GlassPricingTable` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/pricing-table.md (or `get_component` "pricing-table" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/pricing-table.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'

   <GlassPricingTable
     periods={[
       { value: 'month', label: 'Monthly', unit: 'a month' },
       { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' },
     ]}
     plans={[
       { value: 'solo', title: 'Solo', price: 0, unit: 'for good', features: ['1 seat'] },
       { value: 'team', title: 'Team', price: { month: 15, year: 12 }, highlighted: true, features: ['10 seats', 'Shared pages'] },
     ]}
     onChoose={(plan, period) => startCheckout(plan, period)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One of several in a form that is sent later: use Choice Card.
- A thing in a shop: use Product Card.
- Figures in rows and columns: use Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
