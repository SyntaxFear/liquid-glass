Show where a parcel is: ordered, packed, on its way and delivered, each with its time.

Use `GlassTimeline` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/timeline.md (or `get_component` "timeline" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/timeline.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

   <GlassTimeline
     aria-label="Order 4118"
     items={[
       { id: 'packed', title: 'Packed', time: '2026-12-21T09:12', body: 'Two boxes, 4 kg' },
       { id: 'way', title: 'On the way', time: '2026-12-24T06:30Z', active: true },
       { id: 'door', title: 'At your door', timeLabel: 'Around five' },
     ]}
   />

   <GlassTimeline reversed groupByDay items={events} onLoadMore={hasMore ? loadMore : undefined} aria-label="History" />
   ```

If I turn out to need one of these, use that instead and tell me:
- Steps the visitor goes through: use Stepper.
- How far one task has come: use Progress.
- Rows to open and act on: use Item.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
