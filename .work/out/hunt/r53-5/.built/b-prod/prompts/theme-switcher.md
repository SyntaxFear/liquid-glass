Give the site a dark look, and let visitors choose between light, dark and what their system has, with a small button in the bar at the top. It must not flash white on loading.

Use `GlassThemeSwitcher` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/theme-switcher.md (or `get_component` "theme-switcher" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/theme-switcher.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'

   <GlassThemeSwitcher />
   ```

If I turn out to need one of these, use that instead and tell me:
- Views of the same page: GlassTabs
- Modes of a tool: GlassToggleGroup
- Any other setting that is on or off: Switch
- A choice of many colours: GlassColorPicker

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
