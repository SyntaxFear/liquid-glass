Show the products of my shop as cards with a picture, a price and a button that adds them to the cart.

Use `GlassProductCard` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/product-card.md (or `get_component` "product-card" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/product-card.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
   import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

   <GlassProductCard
     title="Enamel mug"
     description="Sea blue"
     href="/shop/enamel-mug"
     media={<GlassImage src="/mug.jpg" alt="" />}
     price={24}
     originalPrice={32}
     currency="EUR"
     onAdd={() => addToCart('mug')}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- What is in the cart already: use Shopping Cart.
- One of a few that is chosen in a form: use Choice Card.
- A list read line by line: use Item.
- Plans that are compared: use Pricing Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
