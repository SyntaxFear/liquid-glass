Show whether each of my services is running, slow or down, with a word beside the dot.

Use `GlassStatusDot` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/status-dot.md (or `get_component` "status-dot" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/status-dot.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'

   <GlassStatusDot tone="green" label="Operational" />
   <GlassStatusDot tone="blue" pulse label="Building" />
   <GlassStatusDot tone="red" shapes label="Down" showLabel={false} />
   <GlassStatusDot tone="orange" count={3} label="Warnings" />
   ```

If I turn out to need one of these, use that instead and tell me:
- Whether a person is there: Avatar has a `status` of its own.
- News that needs a sentence, or something done about it: use Alert.
- A word that should catch the eye, like "New": use Badge.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
