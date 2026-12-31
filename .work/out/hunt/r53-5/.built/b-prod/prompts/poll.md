Ask the team where the summer party shall be, and show the shares once somebody has voted.

Use `GlassPoll` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/poll.md (or `get_component` "poll" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/poll.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassPoll } from '@/components/liquid-glass/glass-poll'

   <GlassPoll
     question="Where shall we meet?"
     options={[
       { value: 'lake', label: 'At the lake', votes: 20 },
       { value: 'park', label: 'In the park', votes: 13 },
     ]}
     onValueChange={(value) => sendVote(value)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A choice whose shares nobody needs: use Radio Group or Choice Card.
- Several questions, one after another: use Questionnaire.
- A score in stars: use Rating.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
