Show how much of the 15 GB of an account is taken by mail, photos and files, and how much is free.

Use `GlassStorageMeter` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/storage-meter.md (or `get_component` "storage-meter" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/storage-meter.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

   <GlassStorageMeter
     label="iPhone"
     max={128e9}
     data={[
       { label: 'Photos', value: 41.2e9 },
       { label: 'Apps', value: 22.8e9 },
       { label: 'Music', value: 6.1e9 },
     ]}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- Parts of a whole that has no limit: use Donut Chart.
- One reading on a scale: use Gauge, or Battery.
- Work that gets done: use Progress.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
