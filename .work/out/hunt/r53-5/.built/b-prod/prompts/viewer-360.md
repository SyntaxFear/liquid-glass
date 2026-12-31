Show the shoe from every side, turned by hand, on its product page.

Use `GlassViewer360` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/viewer-360.md (or `get_component` "viewer-360" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/viewer-360.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

   const photos = Array.from({ length: 36 }, (_, i) => `/chair/${i + 1}.jpg`)

   <GlassViewer360 alt="A chair of oak" images={photos} />
   ```

If I turn out to need one of these, use that instead and tell me:
- Pictures of different things: use Lightbox or Carousel.
- Two versions of one thing: use Compare Slider.
- A video that is only watched: use Video Player.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
