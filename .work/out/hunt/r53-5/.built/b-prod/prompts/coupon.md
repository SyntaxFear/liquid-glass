Show a discount code that people can copy or apply to their order, with its last day.

Use `GlassCoupon` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/coupon.md (or `get_component` "coupon" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/coupon.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'

   <GlassCoupon
     offer="20% off"
     title="Your first order"
     description="On everything but gift cards"
     code="HELLO20"
     expires="2027-01-31"
     onApply={(code) => cart.apply(code)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- The thing that is sold: use Product Card.
- News for everybody at the top of the page: use Banner.
- What is shown at a door: use Ticket.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
