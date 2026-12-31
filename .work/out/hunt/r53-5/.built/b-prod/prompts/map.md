Show our shops on a map beside a list of them, with one choice between the two, and tiles from our own server.

Use `GlassMap` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/map.md (or `get_component` "map" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/map.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassMap } from '@/components/liquid-glass/glass-map'

   const places = [
     { id: 'old-town', label: 'Old Town', lat: 41.6934, lng: 44.8015, detail: 'Open until 20:00' },
     { id: 'station', label: 'Main Station', lat: 41.7215, lng: 44.7985, detail: 'Open day and night' },
   ]

   <GlassMap
     aria-label="Our shops"
     tiles="https://tiles.example.com/{z}/{x}/{y}{r}.png"
     attribution={<a href="https://example.com/copyright">© Example Maps</a>}
     places={places}
     className="h-96"
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One address: write it down, with a link to the reader's own maps app.
- Numbers by region, to be compared: use Chart with bars.
- One picture to look at closely: use Lightbox.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
