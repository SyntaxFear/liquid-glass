Give my list of notifications a box of its own that scrolls, with a fade where there is more.

Use `GlassScrollArea` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/scroll-area.md (or `get_component` "scroll-area" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/scroll-area.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

   <GlassScrollArea aria-label="Guests" className="h-72" contentClassName="p-4">
     {guests.map((guest) => <Guest key={guest.id} {...guest} />)}
   </GlassScrollArea>

   <GlassScrollArea orientation="horizontal" arrows snap="start" aria-label="Rooms" contentClassName="gap-3">
     {rooms.map((room) => <Room key={room.id} {...room} />)}
   </GlassScrollArea>
   ```

If I turn out to need one of these, use that instead and tell me:
- A table: Table has the fade and the scrolling already.
- Pictures to be looked at one by one: use Lightbox.
- The page itself: leave its scrolling to the browser.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
