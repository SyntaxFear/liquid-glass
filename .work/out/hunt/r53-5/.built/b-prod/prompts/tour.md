Show new people round my dashboard in four steps, once, with a way to skip it and to see it again.

Use `GlassTour` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/tour.md (or `get_component` "tour" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/tour.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTour } from '@/components/liquid-glass/glass-tour'

   <GlassTour
     storageKey="tour-2026"
     steps={[
       { title: 'Welcome aboard', content: 'Three things, half a minute.' },
       { target: '#search', title: 'Find a trip', content: 'By place, guide or date.' },
       { target: '#filters', title: 'Narrow it down', side: 'right' },
       { target: '#new-trip', title: 'Your turn', content: 'Press it.', interactive: true },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- One thing to point out: use Popover.
- A form or a purchase in parts: use Stepper.
- Explaining what a clearer label would say by itself: change the label.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
