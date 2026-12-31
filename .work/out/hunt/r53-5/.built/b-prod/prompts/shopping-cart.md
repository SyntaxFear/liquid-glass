Show the cart of my shop, where people change how many they want, take things out and check out.

Use `GlassShoppingCart` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/shopping-cart.md (or `get_component` "shopping-cart" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/shopping-cart.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'

   const [items, setItems] = useState([
     { id: 'mug', title: 'Enamel mug', price: 24, quantity: 2 },
     { id: 'lamp', title: 'Reading lamp', price: 89.5, quantity: 1, max: 3 },
   ])

   <GlassShoppingCart
     items={items}
     onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
     onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
     adjustments={[{ label: 'Delivery', amount: 4.5 }]}
     onCheckout={() => pay(items)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Something that is offered, not chosen yet: use Product Card.
- The bill after it is paid: use Receipt.
- Rows that are sorted and compared: use Data Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
