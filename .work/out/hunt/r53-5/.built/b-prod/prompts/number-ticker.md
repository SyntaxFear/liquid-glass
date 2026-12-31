Count down to the opening day on my launch page.

Use `GlassNumberTicker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/number-ticker.md (or `get_component` "number-ticker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/number-ticker.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'

   <GlassNumberTicker value={12480} suffix=" nights" className="text-6xl font-semibold" />
   <GlassNumberTicker value={0.986} from={0.5} format={{ style: 'percent' }} />

   // Down to a time, by the visitor's own clock:
   <GlassNumberTicker until="2027-06-01T09:00" onEnd={openBooking} />
   ```

If I turn out to need one of these, use that instead and tell me:
- A figure people work with: use Stat, which shows it at once.
- A number that changes because someone did something: use GlassCounter, the drums this is made of.
- More than a few on one page: they stop being looked at.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
