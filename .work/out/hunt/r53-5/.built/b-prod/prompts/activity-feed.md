Show my team what happened in the project, newest first, without moving what they are reading.

Use `GlassActivityFeed` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/activity-feed.md (or `get_component` "activity-feed" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/activity-feed.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'

   <GlassActivityFeed
     aria-label="Activity"
     items={[
       {
         id: '2',
         people: [{ name: 'Yuki Ono', src: '/people/yuki.jpg', href: '/people/yuki' }],
         action: <>moved <a href="/boats">Boat list</a> to Done</>,
         time: '2026-12-24T08:02',
       },
       { id: '1', people: [{ name: 'Ana Beridze' }], action: 'liked Harbour plan', group: 'like harbour', time: '2026-12-24T07:40' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- The steps of one thing, an order or a plan: use Timeline.
- People who answer each other: use Comment Thread.
- Rows that are sorted and compared: use Data Table.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
