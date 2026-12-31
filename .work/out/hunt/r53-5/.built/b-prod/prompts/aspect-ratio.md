Keep the place of the cover pictures on my cards while they load, all 16 by 9.

Use `GlassAspectRatio` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/aspect-ratio.md (or `get_component` "aspect-ratio" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/aspect-ratio.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'

   <GlassAspectRatio ratio={3 / 2} caption="The last evening, from the pier.">
     <GlassImage src="/bay.jpg" alt="A boat in a bay" placeholder="#f6b38b" />
   </GlassAspectRatio>

   // Any one element fills it:
   <GlassAspectRatio ratio={16 / 9}>
     <iframe title="Where we are" src="https://…" />
   </GlassAspectRatio>
   ```

If I turn out to need one of these, use that instead and tell me:
- A picture to be opened and looked at closely: use Lightbox.
- Before and after: use Compare Slider.
- Somebody's face: use Avatar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
