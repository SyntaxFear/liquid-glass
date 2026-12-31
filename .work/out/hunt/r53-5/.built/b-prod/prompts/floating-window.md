Keep my notes in a small window over the page that can be moved, resized and folded away.

Use `GlassFloatingWindow` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/floating-window.md (or `get_component` "floating-window" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/floating-window.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'

   <GlassFloatingWindow title="Layer" corner="top-end" storageKey="inspector">
     <Inspector />
   </GlassFloatingWindow>
   ```

If I turn out to need one of these, use that instead and tell me:
- A question that has to be answered: use Dialog.
- Something done beside the page and then put away: use Sheet.
- A little more about one control: use Popover.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
