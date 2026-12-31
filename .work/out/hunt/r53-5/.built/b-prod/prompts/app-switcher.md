Put a button with nine dots in the bar that opens a grid of our apps, each with its icon, and mark the one the visitor is in.

Use `GlassAppSwitcher` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/app-switcher.md (or `get_component` "app-switcher" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/app-switcher.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'

   <GlassAppSwitcher
     value="mail"
     apps={[
       { value: 'mail', label: 'Mail', icon: <MailIcon />, color: '#1e6ef4', href: 'https://mail.example.com' },
       { value: 'docs', label: 'Docs', icon: <img src="/docs.png" alt="" />, href: 'https://docs.example.com' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- The sections of one app or site: GlassNavbar, GlassNavigationMenu or GlassSidebar
- Apps that should always be in sight: GlassDock
- More than about twenty: GlassCommand, which finds them by name

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
