Add a Deploy button that shows "Deploying" while my deploy function runs and "Deployed" with a check once it is done.

Use `GlassActionButton` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/action-button.md (or `get_component` "action-button" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/action-button.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'

   <GlassActionButton
     material="tinted"
     className="bg-neutral-900 text-white"
     pendingLabel="Deploying"
     successLabel="Deployed"
     onAction={deploy} // return the promise
   >
     Deploy
   </GlassActionButton>
   ```

If I turn out to need one of these, use that instead and tell me:
- Plain links and instant actions: use GlassButton.
- Toggling back and forth between two states: use GlassTabs.
- More than one per screen: the droplet says which action the screen is for.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
