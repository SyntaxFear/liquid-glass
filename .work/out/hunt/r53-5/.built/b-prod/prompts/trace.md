Show what my assistant did before it answered: its searches and tool calls, folded into one line once it is done.

Use `GlassTrace` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/trace.md (or `get_component` "trace" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/trace.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTrace } from '@/components/liquid-glass/glass-trace'

   <GlassTrace
     running={busy}
     steps={[
       { id: 'think', kind: 'think', title: 'Thought about the pass', duration: 4000, detail: thoughts },
       { id: 'road', kind: 'search', title: 'Searched for the road', duration: 3000, sources },
       { id: 'files', kind: 'read', title: 'Reading 3 files', status: 'running' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- The history of an order or a page: use Timeline.
- The steps somebody has to take themselves: use Stepper.
- A wait with nothing to tell about it: use Spinner, or the dots of Message.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
