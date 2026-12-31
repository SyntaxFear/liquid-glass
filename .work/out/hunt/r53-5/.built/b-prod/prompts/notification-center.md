Keep what our toasts say in a Notification Center: a bell in the header with the count of unread ones, grouped by where they come from.

Use `GlassNotificationCenter` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/notification-center.md (or `get_component` "notification-center" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/notification-center.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
   import { GlassToaster } from '@/components/liquid-glass/glass-toast'

   export function Header() {
     const [news, setNews] = useToastNotifications()
     return (
       <header>
         <GlassNotificationBell items={news} onItemsChange={setNews} />
         <GlassToaster side="bottom" />
       </header>
     )
   }
   ```

If I turn out to need one of these, use that instead and tell me:
- News that is over once it is read: GlassToast alone
- One thing that is going on right now: GlassDynamicIsland
- The history of one record: GlassTimeline

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
