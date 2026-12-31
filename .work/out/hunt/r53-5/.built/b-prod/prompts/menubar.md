Add a menu bar to my editor with File, Edit and View, their commands and their shortcuts.

Use `GlassMenubar` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/menubar.md (or `get_component` "menubar" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/menubar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { useShortcut } from '@ui-sdk/react/shortcuts'
   import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
   import { GlassMenuItem, GlassMenuShortcut } from '@/components/liquid-glass/glass-menu'

   // A menu only writes its shortcuts down: bind them where the action is.
   useShortcut('mod+s', save)

   <GlassMenubar aria-label="Editor">
     <GlassMenubarMenu>
       <GlassMenubarTrigger>File</GlassMenubarTrigger>
       <GlassMenubarContent>
         <GlassMenuItem onSelect={openFile}>Open…</GlassMenuItem>
         <GlassMenuItem shortcut="mod+s" onSelect={save}>Save <GlassMenuShortcut /></GlassMenuItem>
       </GlassMenubarContent>
     </GlassMenubarMenu>
     <GlassMenubarMenu>
       <GlassMenubarTrigger>Edit</GlassMenubarTrigger>
       <GlassMenubarContent>
         <GlassMenuItem onSelect={undo}>Undo</GlassMenuItem>
       </GlassMenubarContent>
     </GlassMenubarMenu>
   </GlassMenubar>
   ```

If I turn out to need one of these, use that instead and tell me:
- The sections of a site or an app: use Navigation Menu, Tab Bar or Sidebar.
- One menu, or a few actions that are always the same: use Menu or Button Group.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
