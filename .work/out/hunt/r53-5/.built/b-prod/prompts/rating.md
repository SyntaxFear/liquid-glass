Ask for a rating of one to five stars after an order, and show the average beside the product's name.

Use `GlassRating` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/rating.md (or `get_component` "rating" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/rating.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassRating } from '@/components/liquid-glass/glass-rating'

   const [stars, setStars] = useState<number | null>(null)

   <GlassRating aria-label="Your rating" value={stars} onValueChange={setStars} />
   <GlassRating readOnly value={4.3} count={128} />
   ```

If I turn out to need one of these, use that instead and tell me:
- A value on a scale that is no judgement, like a volume: use Slider.
- Yes or no, liked or not: use Toggle, or Switch.
- How far something has come: use Progress.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
