Add a right-click menu to the files in my list: Open, Rename, Move and Delete, which are also in a visible menu.

Use `GlassContextMenu` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/context-menu.md (or `get_component` "context-menu" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/context-menu.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
   import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'

   <GlassContextMenu>
     <GlassContextMenuTrigger asChild>
       <button onClick={openFile}>Itinerary.pdf</button>
     </GlassContextMenuTrigger>
     <GlassContextMenuContent aria-label="Itinerary.pdf">
       <GlassMenuItem onSelect={openFile}>Open</GlassMenuItem>
       <GlassMenuItem onSelect={rename}>Rename</GlassMenuItem>
       <GlassMenuSeparator />
       <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
     </GlassContextMenuContent>
   </GlassContextMenu>
   ```

If I turn out to need one of these, use that instead and tell me:
- The only way to an action: nobody sees that it is there. Give the row a Menu as well.
- The browser's own menu is the better one: links, images to save, text to copy.
- Everything the app can do, wherever the pointer is: use Command or Menubar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
