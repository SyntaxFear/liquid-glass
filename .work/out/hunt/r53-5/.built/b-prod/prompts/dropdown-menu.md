Put Rename, Duplicate and Delete behind the three dots of my project card.

Use `GlassDropdownMenu` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/dropdown-menu.md (or `get_component` "dropdown-menu" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dropdown-menu.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import {
     GlassDropdownMenu,
     GlassDropdownMenuContent,
     GlassDropdownMenuItem,
     GlassDropdownMenuSeparator,
     GlassDropdownMenuTrigger,
   } from '@/components/liquid-glass/glass-dropdown-menu'

   <GlassDropdownMenu over="center">
     <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
     <GlassDropdownMenuContent>
       <GlassDropdownMenuItem onSelect={rename}>Rename</GlassDropdownMenuItem>
       <GlassDropdownMenuItem onSelect={duplicate}>Duplicate</GlassDropdownMenuItem>
       <GlassDropdownMenuSeparator />
       <GlassDropdownMenuItem destructive onSelect={remove}>Delete</GlassDropdownMenuItem>
     </GlassDropdownMenuContent>
   </GlassDropdownMenu>
   ```

If I turn out to need one of these, use that instead and tell me:
- Picking a value that stays selected: use Select.
- Two or three actions that fit on screen: show them in a Button Group.
- Several of these on one screen: one stretching list is a moment, many are noise.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
