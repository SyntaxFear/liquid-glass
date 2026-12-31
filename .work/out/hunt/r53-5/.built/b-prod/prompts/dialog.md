Add a dialog to rename a project, with one field, Cancel and Rename, that closes once it is saved.

Use `GlassDialog` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/dialog.md (or `get_component` "dialog" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dialog.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import {
     GlassDialog,
     GlassDialogClose,
     GlassDialogContent,
     GlassDialogDescription,
     GlassDialogFooter,
     GlassDialogTitle,
     GlassDialogTrigger,
   } from '@/components/liquid-glass/glass-dialog'

   <GlassDialog>
     <GlassDialogTrigger>Archive</GlassDialogTrigger>
     <GlassDialogContent>
       <GlassDialogTitle>Archive this board?</GlassDialogTitle>
       <GlassDialogDescription>It leaves the sidebar. You can bring it back from Settings.</GlassDialogDescription>
       <GlassDialogFooter>
         <GlassDialogClose>Cancel</GlassDialogClose>
         <GlassDialogClose variant="solid" onClick={archive}>Archive</GlassDialogClose>
       </GlassDialogFooter>
     </GlassDialogContent>
   </GlassDialog>
   ```

If I turn out to need one of these, use that instead and tell me:
- A little more about one control: use Popover, which comes out of its button and leaves the page usable.
- A list of actions: use Menu or Dropdown Menu. Picking a value: use Select.
- A small question that belongs to one button, a row to delete: use Popconfirm.
- News that asks nothing of the visitor (saved, copied): do not take the page away for it.
- Asking before something common that can be undone (moving a file to the trash), or anything as the page loads: ask only before what cannot be taken back.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
