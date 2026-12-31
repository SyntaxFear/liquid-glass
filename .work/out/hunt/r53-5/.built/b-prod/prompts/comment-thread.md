Add comments with replies and likes under my article, saved through our API.

Use `GlassCommentThread` from Liquid Glass UI. It is installed as real files: do not write a version of your own.

1. Read its page first: https://liquidglasskit.vercel.app/docs/comment-thread.md (or `get_component` "comment-thread" of the liquid-glass MCP server).

2. It needs React 19, Tailwind CSS 4.1 or newer and an `@/` alias. If the project has no `components.json`, run this first:

   ```bash
   npx shadcn@4.24.1 init -d
   ```

3. Install it, with what this code needs besides:

   ```bash
   npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/comment-thread.json --overwrite
   ```

4. Call it like this. Names, texts and data are samples: write mine.

   ```tsx
   import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'

   <GlassCommentThread
     aria-label="Comments"
     comments={toCommentTree(comments)} // [{ id, parentId, author, time, body, mine }]
     onSend={async (body, to) => {
       const saved = await save({ body, parentId: to?.id })
       setComments((all) => [...all, saved])
     }}
     onLike={(comment, liked) => like(comment.id, liked)}
     onEdit={(comment, body) => change(comment.id, body)}
     onRemove={(comment) => remove(comment.id)}
   />
   ```

If I turn out to need one of these, use that instead and tell me:
- A chat, where the newest is what counts: use Message in a Message Scroller.
- What happened, with no one to answer: use Timeline.

- Never edit the files in `components/liquid-glass/`. Change the look with props and `className` only.
- Import from the component's own file, as above.
- Fit my project: its routes, data, language and the way its code is written.

You are done when the project type-checks and builds, the control works with the keyboard alone, and it looks right in light and dark and on a screen 390 px wide. Then tell me in a few lines what you changed.
