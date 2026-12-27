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
