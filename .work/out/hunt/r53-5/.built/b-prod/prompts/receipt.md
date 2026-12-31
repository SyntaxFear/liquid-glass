Show the receipt of an order that is paid: its things, the sums, how it was paid and a code to open it again.

Use `GlassReceipt` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/receipt.md (or `get_component` "receipt" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/receipt.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'

   <GlassReceipt
     title="North & Pine"
     details={[{ label: 'Order', value: 'NP-20417', copy: true }]}
     items={[
       { id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 },
       { id: 'lamp', title: 'Reading lamp', price: 89.5 },
     ]}
     adjustments={[{ label: 'Delivery', amount: 4.5 }]}
     payments={[{ label: 'Visa ending 4242', amount: 142 }]}
     code="https://northandpine.example/r/20417"
   >
     Thank you.
   </GlassReceipt>
   ```

If I turn out to need one of these, use that instead and tell me:
- What is not paid yet and can be changed: use Shopping Cart.
- Names and values without sums: use Description List.
- Many rows that are compared: use Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
