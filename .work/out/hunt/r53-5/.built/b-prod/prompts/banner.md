Announce my new release across the top of the site, with a link, and keep it closed for whoever closes it.

Use `GlassBanner` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/banner.md (or `get_component` "banner" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/banner.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'

   // First in the page, before the header:
   <GlassBanner
     action={<GlassBannerAction asChild><a href="/routes">See the timetable</a></GlassBannerAction>}
     dismissible
     storageKey="night-trains"
   >
     Night trains to Batumi are back.
   </GlassBanner>

   // One flat colour, for what has to be seen at once:
   <GlassBanner tone="red">Tickets cannot be bought right now.</GlassBanner>
   ```

If I turn out to need one of these, use that instead and tell me:
- Something about one part of the page: use Alert, there.
- News that may go by itself: use Toast.
- More than one banner at a time: give one its `messages`.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
