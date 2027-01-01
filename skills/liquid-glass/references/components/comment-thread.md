<!-- Generated from src/docs/content.ts by scripts/ai-files.ts. Do not edit by hand. -->

# GlassCommentThread

> Comments and the answers to them, each on a line from the one it answers. Writing, answering, liking, changing and deleting are built in.

```tsx
'use client'

import { useState } from 'react'

import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'

const HOUR = 36e5
const now = Date.now()

// As a server keeps them: one after another, each with the one it answers.
const BEGIN: Parameters<typeof toCommentTree>[0] = [
  { id: 'a', author: 'Ana Beridze', time: now - 5 * HOUR, body: 'The bridge at Zemo is closed until May. The bus goes round by the lake.', likes: 12, liked: true },
  { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: now - 4 * HOUR, body: 'How much longer is that?', likes: 1 },
  { id: 'c', parentId: 'b', author: 'Ana Beridze', time: now - 3 * HOUR, body: 'Forty minutes, but you see the lake.', badge: <GlassChip size="sm">Guide</GlassChip>, likes: 4 },
  { id: 'd', parentId: 'a', author: 'Mina Sato', time: now - 2 * HOUR, body: 'Then I will bring breakfast.', mine: true, edited: true },
  { id: 'e', author: 'Tomás Oliveira', time: now - 26 * HOUR, body: 'Is there a place for bicycles on that bus?' },
]
const COLS = 13
const ROWS = 17

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}
// Like one, answer one: the field opens where the answer will stand, and Send waits half a second. Press 3 replies
// and they fold away. Mina is you: her comment has a menu, to change it or to delete it. Behind them, only the
// Press demo's fine grid on the page's own colour: plain DOM, every cell draws its own top and left line, fainter
// towards the edge.
export default function Demo() {
  const [list, setList] = useState(BEGIN)
  const change = (id: string, part: object) => setList((all) => all.map((one) => (one.id === id ? { ...one, ...part } : one)))
  return (
    <div className="relative isolate flex min-h-[42rem] w-full max-w-xl justify-center py-10">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassCommentThread
        aria-label="Comments"
        className="max-w-120 text-neutral-900 dark:text-white"
        avatar={<GlassAvatar name="Mina Sato" aria-hidden />}
        comments={toCommentTree(list)}
        onSend={async (body, to) => {
          await new Promise((done) => setTimeout(done, 500))
          const mine = { id: crypto.randomUUID(), parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }
          setList((all) => (to ? [...all, mine] : [mine, ...all]))
        }}
        onLike={({ id, likes = 0 }, liked) => change(id, { liked, likes: likes + (liked ? 1 : -1) })}
        onEdit={({ id }, body) => change(id, { body, edited: true })}
        // One that has answers leaves its place, so that they keep theirs.
        onRemove={({ id }) => (list.some((one) => one.parentId === id) ? change(id, { removed: true }) : setList((all) => all.filter((one) => one.id !== id)))}
      />
    </div>
  )
}
```

**Use it for**

- What people say under an article, a photo, a file or a task.
- People answer each other, and it should be seen who answers whom.

**Not for**

- A chat, where the newest is what counts: use Message in a Message Scroller.
- What happened, with no one to answer: use Timeline.

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/comment-thread.json
```

The code on this page also uses Chip:

```bash
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/chip.json
```

> The menu and the tooltip come from UI SDK, so Comment Thread needs `@ui-sdk/core` and `@ui-sdk/react`. The install command adds them at the exact version this was built on: UI SDK is in beta and its API may still change.

## Usage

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

The comments are yours: it runs a function, and shows what is in `comments` afterwards. Each may have `replies`, the answers to it. `toCommentTree` makes that out of a plain list in which each has the `parentId` of the one it answers.

Return a Promise from `onSend` or `onEdit` and the field waits for it. If it fails, the text stays in the field and it says so, also when the field was shut meanwhile. An answer that was begun is still there when its field is opened again.

Edit and Delete are in the menu of those that are `mine`, for as long as you give `onEdit` and `onRemove`. Only a `body` that is text can be changed. `menu` adds your own GlassMenuItems to the menu of any comment. Delete runs at once: ask first with `createConfirm()` of GlassDialog if it cannot be undone.

## Examples

### Only to read, on a card

```tsx
'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCommentThread, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'

const DAY = 864e5
const now = Date.now()

const comments: GlassComment[] = [
  {
    id: 'a',
    author: 'Priya Raman',
    time: now - DAY,
    body: 'We stayed four nights in October. The room under the roof is small, and it has the view. In the evening the family cooks for everybody at one long table, and nobody asks when you will leave. Take a torch for the path from the bus: there is no light after the mill, and the dog at the last house only looks angry.',
    likes: 31,
    replies: [{ id: 'b', author: 'Jonas Weber', time: now - DAY / 2, body: 'His name is Bombora, and he wants bread.', likes: 58 }],
  },
  { id: 'c', author: 'Someone', removed: true, replies: [{ id: 'd', author: 'Amara Osei', time: now - DAY / 6, body: 'It opens at eight, also on Sunday.', likes: 3 }] },
]
const older: GlassComment[] = [{ id: 'e', author: 'Tomás Oliveira', time: now - 40 * DAY, body: 'The path was dry in August.' }]

// Only read, in a card: one flat list (`maxDepth={0}`), where an answer says to whom it is. A long one is cut after
// three lines, one that was deleted keeps its place, and older ones come at the press of the button.
export default function Demo() {
  const [all, setAll] = useState(false)
  return (
    <GlassCard className="w-full max-w-md p-6">
      <h3 className="mb-4 text-[17px] leading-6 font-semibold">Guest book</h3>
      <GlassCommentThread
        aria-label="Guest book"
        maxDepth={0}
        lines={3}
        comments={all ? [...comments, ...older] : comments}
        onLoadMore={
          all
            ? undefined
            : async () => {
                await new Promise((done) => setTimeout(done, 700))
                setAll(true)
              }
        }
      />
    </GlassCard>
  )
}
```

Without `onSend` there is no field, and without `onLike` the likes are only read. `maxDepth={0}` is one flat list, in which an answer says to whom it is. `lines` cuts a long text, with a button for the rest. One that is `removed` keeps its place, so that its answers do. `onLoadMore` puts a button under the comments; leave it out when there are no more.

## Languages

```tsx
<GlassCommentThread
  comments={comments}
  labels={{
    write: 'Kommentar schreiben', send: 'Senden', cancel: 'Abbrechen', save: 'Speichern', reply: 'Antworten',
    like: 'Gefällt mir', to: 'an', replies: (n) => (n === 1 ? '1 Antwort' : `${n} Antworten`),
  }}
/>
```

The times come in the page's language by themselves. The other words are `more`, `edit`, `remove`, `edited`, `removed`, `failed`, `empty`, `loadMore`, `readMore` and `readLess`. Those you leave out stay English.

## API reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `comments` | `GlassComment[]` | — | The comments, in the order they stand in. Of each: `id` and `author`; `time`, `body`, `replies`; `avatar`, `href` (the name is a link), `badge` (a word after the name); `likes`, `liked`; `mine`, `edited`, `removed`. |
| `onSend` | `(text: string, to: GlassComment \| null) => unknown` | — | Runs with what was written and the comment it answers. A Promise is waited for. Without it there is no field and no Reply. |
| `onLike` | `(comment, liked: boolean) => void` | — | Runs when one is liked, or not any more. Without it `likes` are only read. |
| `onEdit` | `(comment, text: string) => unknown` | — | Runs with the new text of one of yours. A Promise is waited for. |
| `onRemove` | `(comment) => void` | — | Runs when Delete is chosen on one of yours. |
| `menu` | `(comment) => ReactNode` | — | More for a comment's menu: GlassMenuItems. |
| `avatar` | `ReactNode` | — | Your picture beside the first field: a GlassAvatar with `aria-hidden`. |
| `maxDepth` | `number` | `2` | How many steps in an answer may stand. Deeper ones say to whom they are. |
| `defaultRepliesOpen` | `boolean` | `true` | Whether the answers show at first. |
| `lines` | `number` | — | Cuts a text after so many lines. |
| `onLoadMore` | `() => unknown` | — | Puts a button under the comments that asks for more. A Promise is waited for. |
| `labels` | `Partial<GlassCommentLabels>` | — | The words it brings itself. |
| `locale` | `string` | — | The language of the times and the numbers. Default the page's (`<html lang>`). |
| `className` | `string` | — | Its width and margins. By default it is as wide as what it stands in. |
| `…` | `section props` | — | Every other native prop goes to the `<section>`: `aria-label`, `id`… |

## Accessibility

- The comments are a list, the answers a list in it, and each is an `<article>` with its author's name.
- In a field Enter is a new line; ⌘ Enter or Ctrl Enter sends. Escape shuts the field of an answer and leaves the dialog around it alone.
- The focus goes into a field that opens, back to its button when it shuts, and to the next comment when one is deleted.
- That something could not be sent is announced.
- With reduced motion the answers are there and gone at once; without WebGL2 the fields and the menu are plain frosted ones.

Source: https://liquidglasskit.vercel.app/docs/comment-thread
