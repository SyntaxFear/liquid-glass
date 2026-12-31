Show the words our guests use most in their reviews as a word cloud, with food in orange.

Use `GlassWordCloud` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/word-cloud.md (or `get_component` "word-cloud" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/word-cloud.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

   <GlassWordCloud
     aria-label="What guests wrote"
     data={[
       { label: 'quiet', value: 64 },
       { label: 'breakfast', value: 41, tone: 'orange' },
       { label: 'garden', value: 27, tone: 'green' },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Numbers to compare: use Bar Chart.
- Words to press, to filter by them: use Chip or Filters.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
