Build the scrolling part of my chat: it follows new messages at the end, and loads older ones at the top.

Use `GlassMessageScroller` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/message-scroller.md (or `get_component` "message-scroller" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message-scroller.json https://liquidglasskit.vercel.app/r/message.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassMarker } from '@/components/liquid-glass/glass-marker'
   import { GlassMessage } from '@/components/liquid-glass/glass-message'
   import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'

   <GlassMessageScroller aria-label="Trip to Svaneti" className="h-96" onReachStart={older ? loadOlder : undefined}>
     {messages.map((message) => (
       <Fragment key={message.id}>
         {message.newDay && <GlassMarker sticky>{message.day}</GlassMarker>}
         <GlassMessage from={message.mine ? 'me' : 'them'} name={message.author} time={message.time}>
           {message.text}
         </GlassMessage>
       </Fragment>
     ))}
   </GlassMessageScroller>
   ```

If I turn out to need one of these, use that instead and tell me:
- A list that is read from its start: use Scroll Area.
- A conversation that is the page itself, with no box: leave its scrolling to the browser.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
