Show the running timer and the current song in a Dynamic Island at the top of the app, and let each open into its controls.

Use `GlassDynamicIsland` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/dynamic-island.md (or `get_component` "dynamic-island" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/dynamic-island.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'

   <GlassDynamicIsland
     className="fixed inset-x-0 top-4 z-40"
     activities={[
       { id: 'timer', label: 'Pasta timer', leading: <ClockIcon />, trailing: '4:32', content: <Timer /> },
       { id: 'song', label: 'Now playing', leading: <MusicIcon />, content: <Player /> },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Something that has just happened: GlassToast
- News that everyone must read: GlassBanner
- A control that is always there: GlassPopover

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
