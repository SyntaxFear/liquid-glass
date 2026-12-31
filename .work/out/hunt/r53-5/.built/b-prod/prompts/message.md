Show the conversation with my assistant: my questions as bubbles, its answers as text that appears while it is written.

Use `GlassMessage` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/message.md (or `get_component` "message" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/message.json https://liquidglasskit.vercel.app/r/avatar.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
   import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'

   <GlassMessage
     name="Ana Beridze"
     avatar={<GlassAvatar name="Ana Beridze" aria-hidden />}
     time="14:02"
     reactions={[{ emoji: '👍', count: 2, mine: true }]}
     onReact={(emoji) => react(emoji)}
     actions={<GlassMessageAction label="Reply" onClick={reply}><ReplyIcon /></GlassMessageAction>}
   >
     Are you at the gate?
   </GlassMessage>
   <GlassMessage from="me" time="14:03" status="read">Two minutes.</GlassMessage>

   <GlassMessage variant="plain" streaming={writing}>
     <Markdown>{answer}</Markdown>
   </GlassMessage>
   ```

If I turn out to need one of these, use that instead and tell me:
- The box they scroll in, that keeps up with the newest: put them in a Message Scroller.
- A day, or somebody who joined: use Marker.
- News from the app that goes by itself: use Toast.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
