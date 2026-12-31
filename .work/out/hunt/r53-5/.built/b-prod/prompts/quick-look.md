Show the files that came with a message in a grid, and let people look at each one without downloading it.

Use `GlassQuickLook` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/quick-look.md (or `get_component` "quick-look" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/quick-look.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'

   const files = [
     { src: '/files/harbour.jpg', name: 'Harbour.jpg', size: 2_480_000, thumbnail: '/files/harbour-128.jpg' },
     { src: '/files/contract.pdf', name: 'Contract.pdf', size: 312_000 },
     { src: '/files/costs.csv', name: 'Costs.csv', size: 1_240 },
   ]

   <GlassQuickLook files={files}>
     {files.map((file, i) => (
       <GlassQuickLookItem key={file.name} index={i} />
     ))}
   </GlassQuickLook>
   ```

If I turn out to need one of these, use that instead and tell me:
- Pictures alone: use Lightbox, which zooms.
- A document that is read or changed for long: give it a page.
- A single video or sound on a page: use Video Player or Audio Player.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
