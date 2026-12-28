---
slug: comment-thread
title: Comment Thread
name: GlassCommentThread
file: glass-comment-thread.tsx
kind: lists
after: timeline
sdk: none
---
## decided
Read, not pressed: it stands in the colours of the text around it, like Timeline and Message. Glass are only the fields one writes in, two at most, however many comments there are.

| Piece | Part |
| --- | --- |
| the fields | `GlassInputGroup` with its Textarea and buttons; `AT_WORK` and `SpinnerOver` while it sends |
| Reply, the heart, the answers' button | `GlassSoftButton` `sm` `bare`, as on Message |
| folding | `GlassCollapsible`; a long text, `GlassReadMore` |
| the menu | `GlassMenu` |
| the time | `GlassAgo` (Timeline's own words and tooltip) |
| the picture, the number | `GlassAvatar`, `GlassCounter` |
| More comments | `GlassLoadMore` (new, small; Activity Feed has it too) |

Left open and decided: the comments are the app's, it only says what somebody wants. Answers go two steps in and not further: on a phone a third leaves no room for the words; a deeper one stands beside the one it answers and says to whom it is. A new text is kept while its field is shut, a change is not. No question before Delete: that is the app's (`onRemove`), with `createConfirm()` of GlassDialog. A deleted one that has answers is the app's choice too (`removed`).
## page
```ts
{
    slug: 'comment-thread',
    group: 'components',
    title: 'Comment Thread',
    name: 'GlassCommentThread',
    description: 'Comments and the answers to them, each on a line from the one it answers. Writing, answering, liking, changing and deleting are built in.',
    verb: 'Discuss',
    signature: 'An answer is written where it will stand, on the line from the one it answers.',
    hero: 'glass-comment-thread-basic',
    blocks: [
      {
        type: 'when',
        use: [
          'What people say under an article, a photo, a file or a task.',
          'People answer each other, and it should be seen who answers whom.',
        ],
        avoid: [
          'A chat, where the newest is what counts: use Message in a Message Scroller.',
          'What happened, with no one to answer: use Timeline.',
        ],
      },
      { type: 'install', item: 'comment-thread' },
      {
        type: 'note',
        text: 'The menu and the tooltip come from UI SDK, so Comment Thread needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.',
      },
      h('Usage'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'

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
/>`,
      },
      {
        type: 'p',
        text: 'The comments are yours: it runs a function, and shows what is in `comments` afterwards. Each may have `replies`, the answers to it. `toCommentTree` makes that out of a plain list in which each has the `parentId` of the one it answers.',
      },
      {
        type: 'p',
        text: 'Return a Promise from `onSend` or `onEdit` and the field waits for it. If it fails, the text stays in the field and it says so, also when the field was shut meanwhile. An answer that was begun is still there when its field is opened again.',
      },
      {
        type: 'p',
        text: 'Edit and Delete are in the menu of those that are `mine`, for as long as you give `onEdit` and `onRemove`. Only a `body` that is text can be changed. `menu` adds your own GlassMenuItems to the menu of any comment. Delete runs at once: ask first with `createConfirm()` of GlassDialog if it cannot be undone.',
      },
      h('Examples'),
      { type: 'demo', id: 'glass-comment-thread-flat', title: 'Only to read, on a card' },
      {
        type: 'p',
        text: 'Without `onSend` there is no field, and without `onLike` the likes are only read. `maxDepth={0}` is one flat list, in which an answer says to whom it is. `lines` cuts a long text, with a button for the rest. One that is `removed` keeps its place, so that its answers do. `onLoadMore` puts a button under the comments; leave it out when there are no more.',
      },
      h('Languages'),
      {
        type: 'code',
        title: 'app.tsx',
        code: `<GlassCommentThread
  comments={comments}
  labels={{
    write: 'Kommentar schreiben', send: 'Senden', cancel: 'Abbrechen', save: 'Speichern', reply: 'Antworten',
    like: 'Gefällt mir', to: 'an', replies: (n) => (n === 1 ? '1 Antwort' : \`\${n} Antworten\`),
  }}
/>`,
      },
      {
        type: 'p',
        text: 'The times come in the page\'s language by themselves. The other words are `more`, `edit`, `remove`, `edited`, `removed`, `failed`, `empty` and `loadMore`. Those you leave out stay English.',
      },
      h('API reference'),
      {
        type: 'props',
        rows: [
          { name: 'comments', type: 'GlassComment[]', description: 'The comments, in the order they stand in. Of each: `id` and `author`; `time`, `body`, `replies`; `avatar`, `href` (the name is a link), `badge` (a word after the name); `likes`, `liked`; `mine`, `edited`, `removed`.' },
          { name: 'onSend', type: '(text: string, to: GlassComment | null) => unknown', description: 'Runs with what was written and the comment it answers. A Promise is waited for. Without it there is no field and no Reply.' },
          { name: 'onLike', type: '(comment, liked: boolean) => void', description: 'Runs when one is liked, or not any more. Without it `likes` are only read.' },
          { name: 'onEdit', type: '(comment, text: string) => unknown', description: 'Runs with the new text of one of yours. A Promise is waited for.' },
          { name: 'onRemove', type: '(comment) => void', description: 'Runs when Delete is chosen on one of yours.' },
          { name: 'menu', type: '(comment) => ReactNode', description: 'More for a comment\'s menu: GlassMenuItems.' },
          { name: 'avatar', type: 'ReactNode', description: 'Your picture beside the first field: a GlassAvatar with `aria-hidden`.' },
          { name: 'maxDepth', type: 'number', default: '2', description: 'How many steps in an answer may stand. Deeper ones say to whom they are.' },
          { name: 'defaultRepliesOpen', type: 'boolean', default: 'true', description: 'Whether the answers show at first.' },
          { name: 'lines', type: 'number', description: 'Cuts a text after so many lines.' },
          { name: 'onLoadMore', type: '() => unknown', description: 'Puts a button under the comments that asks for more. A Promise is waited for.' },
          { name: 'labels', type: 'Partial<GlassCommentLabels>', description: 'The words it brings itself.' },
          { name: 'locale', type: 'string', description: 'The language of the times and the numbers. Default the page\'s (`<html lang>`).' },
          { name: 'className', type: 'string', description: 'Its width and margins. By default it is as wide as what it stands in.' },
          { name: '…', type: 'section props', description: 'Every other native prop goes to the `<section>`: `aria-label`, `id`…' },
        ],
      },
      h('Accessibility'),
      {
        type: 'list',
        items: [
          'The comments are a list, the answers a list in it, and each is an `<article>` with its author\'s name.',
          'In a field Enter is a new line; ⌘ Enter or Ctrl Enter sends. Escape shuts the field of an answer and leaves the dialog around it alone.',
          'The focus goes into a field that opens, back to its button when it shuts, and to the next comment when one is deleted.',
          'That something could not be sent is announced.',
          'With reduced motion the answers are there and gone at once; without WebGL2 the fields and the menu are plain frosted ones.',
        ],
      },
    ],
  },
```
## item
```ts
{
    name: 'comment-thread',
    title: 'GlassCommentThread',
    description: 'Discuss: comments and the answers to them, each on a line from the one it answers, with the fields to write, answer and change, likes, folding and a menu. The comments stay yours. Needs @ui-sdk/core and @ui-sdk/react.',
    entries: [liquid('glass-comment-thread.tsx')],
    dependencies: ['@ui-sdk/core', '@ui-sdk/react'],
  },
```
## change
```ts
{ kind: 'new', page: 'comment-thread', text: 'Comment Thread: comments and the answers to them, on lines that show who answers whom. An answer is written where it will stand, and nothing written is lost when sending fails.' },
```
## task
Add comments with replies and likes under my article, saved through our API.
## also
comments|comment section|replies|nested comments|discussion|threaded comments
## skill
| Discuss | Comments with answers to each other, written, liked, changed and deleted in place | `GlassCommentThread` | `comment-thread` |
## imports
| `GlassCommentThread` | `glass-comment-thread` | `comments` (`{ id, author, time, body, likes, liked, mine, removed, replies }`; `toCommentTree` makes them from a list with `parentId`), `onSend(text, to)`, `onLike`, `onEdit`, `onRemove`, `menu`, `avatar`, `maxDepth`, `lines`, `onLoadMore`, `labels` |
## agents
- `glass-comment-thread.tsx` (discuss): comments and answers in the colours of the text around them; only the fields are glass. The app keeps the comments. It keeps `turned` (which were folded by hand), `open` (one field for an answer or a change at a time) and `drafts`. Past `maxDepth` the answers are laid flat (`flat`) and say to whom they are. `next` holds where the focus goes once a deleted comment is gone. The lines are one layer of 15%: laid over each other the pieces would show.
- `glass-ago.tsx`: a moment as people say it, with the whole date in a shared tooltip; for Timeline, Comment Thread and Activity Feed. `glass-load-more.tsx`: the button under a list that has more; when it goes it hands the focus to the first row it brought.
## index
export { GlassCommentThread, toCommentTree, type GlassComment, type GlassCommentLabels, type GlassCommentThreadProps } from './glass-comment-thread'
## shared
- `glass-timeline.tsx` (commit 88b4d739): its `useMinute`, `readTime`, `useWords`, `DAY`, `dayOf` and the types moved, word for word, to the new `glass-ago.tsx`, which it imports. `GlassTimelineTime` and all it draws are as before.
- Seen on the way, not touched: `glass-timeline.tsx`'s `<time>` names a tooltip as its description that is not on the page until it shows (`aria-describedby`), so `shoot` reports it. `GlassAgo` leaves it out, as Message does.
- New support files: `glass-ago.tsx`, `glass-load-more.tsx`.
## edges
- Data: none, sixty with answers, six steps deep, ids with spaces, an answer to one that is not there, an answer whose own is deleted, a time that is none, a body that is no text, names and words of 60 letters, 1,234,567 likes.
- Writing: spaces only, new lines, Ctrl Enter and the button, twice at once, slow, failed, thrown at once, again after that; a field shut and opened again keeps its text; one field at a time; sent while one writes elsewhere; failed while its field is shut, or another is open; opened again while on its way; an answer under folded ones.
- Changing: kept, left, nothing changed, deleted elsewhere meanwhile. Deleting: the middle one, the last one, by somebody else while it is answered.
- Folding: open and shut, at first, the count of all below. Depth 0, 2 and beyond.
- More: waits, brings, goes, and the focus.
- Pointer, finger, keyboard, in a Dialog; right to left, 320 px, themes, no WebGL2, reduced motion, StrictMode: by machine.
- The server: eight scenes, server against browser.
## results
check: PASS (on the joined files). props: PASS. consistent: CONSISTENT. tsc: the known errors of dialog-lab. hooks: PASS. shoot: both demos, 8 of 8. edges: ALL PASS. scenes: ALL PASS; five things taken out one at a time, each failed its own case.
Not tried: Safari, Firefox, a real phone, a screen reader, an input method's own keys.
