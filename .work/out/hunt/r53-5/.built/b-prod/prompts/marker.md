Put the day between the messages of my chat, and a line where the unread ones begin.

Use `GlassMarker` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/marker.md (or `get_component` "marker" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/marker.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'

   <GlassMarker>Yesterday</GlassMarker>
   <GlassMarker tone="red">3 new messages</GlassMarker>
   <GlassMarker variant="plain" action={<GlassMarkerAction onClick={undo}>Undo</GlassMarkerAction>}>
     Ana left the trip
   </GlassMarker>

   <section>
     <GlassMarker sticky>Today</GlassMarker>
     …
   </section>
   ```

If I turn out to need one of these, use that instead and tell me:
- A line between two parts of a page or a card: use Separator.
- News that has to be seen and dealt with: use Alert.
- Things that happened, one under the other, with their times: use Timeline.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
