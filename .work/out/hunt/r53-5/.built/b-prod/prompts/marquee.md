Let the logos of my customers pass by under the hero of my landing page.

Use `GlassMarquee` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/marquee.md (or `get_component` "marquee" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marquee.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'

   <GlassMarquee aria-label="Our partners">
     {partners.map((partner) => <Logo key={partner.id} {...partner} />)}
   </GlassMarquee>

   <GlassMarquee draggable speed={24} direction="end" contentClassName="gap-4 items-stretch">
     {quotes.map((quote) => <Quote key={quote.id} {...quote} />)}
   </GlassMarquee>
   ```

If I turn out to need one of these, use that instead and tell me:
- Anything that has to be read or found: it goes away while you look. Use Scroll Area, or a plain list.
- News everybody has to see: use Banner.
- Words that flow inside a small pill of glass: that is Badge.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
