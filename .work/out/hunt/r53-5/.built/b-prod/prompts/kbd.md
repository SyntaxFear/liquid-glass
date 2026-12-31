List the keyboard shortcuts of my app, with the right keys for a Mac and for Windows.

Use `GlassKbd` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/kbd.md (or `get_component` "kbd" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/kbd.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { useShortcut } from '@ui-sdk/react/shortcuts'
   import { GlassKbd } from '@/components/liquid-glass/glass-kbd'

   // One string binds the keys and shows them.
   useShortcut('mod+shift+k', openCommands)
   <GlassKbd keys="mod+shift+k" />

   <GlassKbd keys="esc" size="sm" />
   <GlassKbd>fn</GlassKbd>
   ```

If I turn out to need one of these, use that instead and tell me:
- The shortcut of an icon button: use Tooltip, whose `shortcut` shows it.
- Code, commands and what is typed: use a `<code>`.
- Something to press on the screen: use Button.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
