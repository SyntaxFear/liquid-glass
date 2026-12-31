Put three quotes of customers in a row on the price page, each with name, picture and stars.

Use `GlassTestimonial` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/testimonial.md (or `get_component` "testimonial" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/testimonial.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'

   <GlassTestimonial name="Ana Beridze" description="Bakery owner, Tbilisi" src="/people/ana.jpg" rating={5}>
     The oven went at six in the morning. We were open again by noon.
   </GlassTestimonial>
   ```

If I turn out to need one of these, use that instead and tell me:
- A quotation inside an article: use Typography's Blockquote.
- Asking for a verdict: use Rating.
- A conversation: use Message.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
