Put a switch at the top of the app that shows the workspace the user is in, lists the others with their logos, and lets them create a new one.

Use `GlassWorkspaceSwitcher` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/workspace-switcher.md (or `get_component` "workspace-switcher" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/workspace-switcher.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

   <GlassWorkspaceSwitcher
     workspaces={[
       { value: 'harbour', name: 'Harbour', detail: '24 members', src: '/harbour.png' },
       { value: 'home', name: 'Personal', detail: 'Just you' },
     ]}
     value={workspace}
     onValueChange={setWorkspace}
     onAdd={() => setCreating(true)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Going to another app: GlassAppSwitcher
- Who is signed in: GlassUserMenu
- A value in a form: GlassSelect
- Hundreds of them: GlassCommand, which finds one by its name

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
