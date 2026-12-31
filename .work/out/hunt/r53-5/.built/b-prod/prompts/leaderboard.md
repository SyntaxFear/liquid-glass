Show this week's top five players with a podium, and my own place under them.

Use `GlassLeaderboard` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/leaderboard.md (or `get_component` "leaderboard" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/leaderboard.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'

   <GlassLeaderboard
     aria-label="This week"
     podium
     max={5}
     items={[
       { id: 'ana', name: 'Ana Beridze', src: '/people/ana.jpg', score: 980, change: 2 },
       { id: 'mina', name: 'Mina Sato', score: 402, me: true },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Many columns that one sorts and filters: use Data Table.
- One figure and how it has changed: use Stat.
- A list one puts in order by hand: use Sortable List.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
