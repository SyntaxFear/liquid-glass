Add a View menu with columns that can be shown or hidden, one of three densities, and an Export submenu.

Use `GlassMenu` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/menu.md (or `get_component` "menu" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menu.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import {
     GlassMenu,
     GlassMenuContent,
     GlassMenuItem,
     GlassMenuSeparator,
     GlassMenuTrigger,
   } from '@/components/liquid-glass/glass-menu'

   <GlassMenu>
     <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
     <GlassMenuContent align="end">
       <GlassMenuItem onSelect={save}>Save to library</GlassMenuItem>
       <GlassMenuItem onSelect={share}>Share</GlassMenuItem>
       <GlassMenuSeparator />
       <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>
     </GlassMenuContent>
   </GlassMenu>
   ```

If I turn out to need one of these, use that instead and tell me:
- A few plain actions out of a button or a Button Group: use Dropdown Menu.
- Picking a value that stays shown on the control: use Select.
- A short form or a note about one control: use Popover.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
