After checkout show a page that waits for the bank and then says that the trip is booked, with the booking number to copy and a button to my trips.

Use `GlassResultPage` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/result-page.md (or `get_component` "result-page" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/result-page.json https://liquidglasskit.vercel.app/r/description-list.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
   import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'

   <GlassResultPage
     kind={order.paid ? 'done' : 'pending'}
     title={order.paid ? 'You are going to Svaneti' : 'Waiting for your bank'}
     details={
       <GlassDescriptionList>
         <GlassDescriptionItem label="Booking" copy>{order.number}</GlassDescriptionItem>
         <GlassDescriptionItem label="Paid">{order.sum}</GlassDescriptionItem>
       </GlassDescriptionList>
     }
     actions={<GlassResultPageAction asChild><a href="/trips">To my trips</a></GlassResultPageAction>}
   >
     The tickets are on their way to your mail.
   </GlassResultPage>
   ```

If I turn out to need one of these, use that instead and tell me:
- Nothing here yet, or nothing found: use Empty State.
- Good news about something small, while one goes on working: use Toast.
- A line about the page one is on: use Alert.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
