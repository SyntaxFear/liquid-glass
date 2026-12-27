import { useState } from 'react'

import { GlassCommentThread, toCommentTree, type GlassComment, type GlassCommentThreadProps } from '@/components/liquid-glass/glass-comment-thread'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v])
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

type Flat = Parameters<typeof toCommentTree>[0][number]
const T = '2020-03-04T10:20'
const LIST: Flat[] = [
  { id: 'a b', author: 'Ana Beridze', time: T, body: 'One\nTwo', likes: 12, liked: true, href: '#ana' },
  { id: 'b', parentId: 'a b', author: 'Kwame Mensah', time: T, body: 'Second' },
  { id: 'c', parentId: 'b', author: 'Yuki Ono', time: T, body: 'Third' },
  { id: 'd', parentId: 'c', author: 'Priya Raman', time: T, body: 'Fourth' },
  { id: 'e', parentId: 'd', author: 'Jonas Weber', time: T, body: 'Fifth' },
  { id: 'f', parentId: 'a b', author: 'Mina Sato', time: T, body: 'Mine', mine: true },
  { id: 'g', author: 'Mina Sato', time: T, body: 'Mine too', mine: true },
  { id: 'h', author: 'Amara Osei', body: <b>Bold</b>, mine: true },
]

/** All of it, kept as an app would. `window.slow`, `window.fails`: how the server is. */
const Live = (props: Partial<GlassCommentThreadProps>) => {
  const [list, setList] = useState(LIST)
  const change = (id: string, part: object) => setList((all) => all.map((one) => (one.id === id ? { ...one, ...part } : one)))
  w.set = setList
  return (
    <GlassCommentThread
      aria-label="Comments"
      comments={toCommentTree(list)}
      onSend={async (body, to) => {
        log('sent')(body, to?.id ?? null)
        await wait(w.slow ?? 30)
        if (w.fails) throw new Error('no')
        const mine = { id: `new ${(w.sent ?? []).length}`, parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }
        setList((all) => (to ? [...all, mine] : [mine, ...all]))
      }}
      onLike={(c, liked) => {
        log('liked')(c.id, liked)
        change(c.id, { liked, likes: (c.likes ?? 0) + (liked ? 1 : -1) })
      }}
      onEdit={async (c, body) => {
        log('edited')(c.id, body)
        if (w.fails) throw new Error('no')
        change(c.id, { body, edited: true })
      }}
      onRemove={(c) => {
        log('removed')(c.id)
        setList((all) => all.filter((one) => one.id !== c.id))
      }}
      {...props}
    />
  )
}
export const Basic = () => <Live />
export const Folded = () => <Live defaultRepliesOpen={false} menu={(c) => <GlassMenuItem onSelect={() => log('menu')(c.id)}>Report</GlassMenuItem>} />
export const Flat0 = () => <Live maxDepth={0} />
export const Many = () => <GlassCommentThread aria-label="Comments" onSend={() => {}} comments={Array.from({ length: 60 }, (_, i) => ({ id: `${i}`, author: `Person ${i}`, body: 'Words', time: T, likes: i, replies: i % 3 ? [] : [{ id: `${i} r`, author: 'Ana', body: 'Yes', time: T }] }))} />
export const Empty = () => <GlassCommentThread aria-label="Comments" comments={[]} />
const LONG = 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogoch'
const deep = (n: number): GlassComment[] => (n ? [{ id: `${n}`, author: `${LONG} ${n}`, badge: 'Author', time: T, edited: true, mine: true, body: `${LONG}${LONG}`, likes: 1234567, replies: deep(n - 1) }] : [])
export const Long = () => <GlassCommentThread aria-label="Comments" className="w-72" comments={deep(6)} onSend={() => {}} onLike={() => {}} onRemove={() => {}} />
/** Only read: nothing to press but what is folded. */
export const Read = () => {
  const [more, set] = useState(true)
  return (
    <GlassCommentThread
      aria-label="Comments"
      comments={[{ id: 'x', author: 'Ana', body: 'Gone', removed: true, mine: true, replies: [{ id: 'y', author: 'Kwame', body: 'Still here', likes: 2 }] }, ...(more ? [] : [{ id: 'z', author: 'Yuki', body: 'Older' }])]}
      onEdit={() => {}}
      onRemove={() => {}}
      onLoadMore={
        more
          ? async () => {
              await wait(120)
              set(false)
            }
          : undefined
      }
    />
  )
}
/** Answers that throw at once, and words of another language. */
export const Words = () => (
  <GlassCommentThread
    aria-label="Kommentare"
    comments={[{ id: 'x', author: 'Ana', body: 'Hallo', time: 'irgendwann' }]}
    onSend={() => {
      throw new Error('no')
    }}
    labels={{ write: 'Kommentar schreiben', send: 'Senden', failed: 'Nicht gesendet.', reply: 'Antworten' }}
  />
)
