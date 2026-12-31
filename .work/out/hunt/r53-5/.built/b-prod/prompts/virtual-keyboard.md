Add an on-screen keyboard to the check-in page, with an @ key, that writes in the field that has the focus.

Use `GlassVirtualKeyboard` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/virtual-keyboard.md (or `get_component` "virtual-keyboard" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/virtual-keyboard.json https://liquidglasskit.vercel.app/r/input.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassInput } from '@/components/liquid-glass/glass-input'
   import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

   <GlassInput aria-label="Name" inputMode="none" />
   <GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" />
   ```

If I turn out to need one of these, use that instead and tell me:
- A page for phones and tablets: their own keyboard knows the language, corrects and swipes.
- Digits alone: use Number Keypad.
- Showing somebody a shortcut: use Kbd.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
