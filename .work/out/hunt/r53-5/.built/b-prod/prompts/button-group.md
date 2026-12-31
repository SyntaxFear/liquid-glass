Put Reply, Archive and Delete for the open message into one group of glass icon buttons, each with a name for screen readers.

Use `GlassButtonGroup` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/button-group.md (or `get_component` "button-group" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button-group.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'

   <GlassButtonGroup aria-label="Message">
     <GlassButtonGroupItem onClick={archive}>Archive</GlassButtonGroupItem>
     <GlassButtonGroupItem onClick={report}>Report</GlassButtonGroupItem>
     <GlassButtonGroupSeparator />
     <GlassButtonGroupItem aria-label="More"><Ellipsis /></GlassButtonGroupItem>
   </GlassButtonGroup>
   ```

If I turn out to need one of these, use that instead and tell me:
- Choosing between options, where one stays selected: use Tabs.
- A single action: use Button.
- Unrelated actions: one body says they belong together.
- One usual action with a few variations of the same: use Split Button. Many tools that have to fit any width: use Toolbar.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
