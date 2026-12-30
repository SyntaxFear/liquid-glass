import { useState } from 'react'
import { GlassCommentThread as C, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
export { default as Basic } from '@/docs/demos/glass-comment-thread-basic'
export { default as Flat } from '@/docs/demos/glass-comment-thread-flat'
const w = globalThis as any, T = '2020-03-04T10:20', wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const LONG = 'The path is long. '.repeat(60)
const L: any[] = [
  { id: 'a', author: 'Ana', time: T, body: 'One\nTwo', likes: 1200, liked: true, href: '#ana', badge: <b>Author</b>, edited: true, avatar: <i data-av="" /> },
  { id: 'b', parentId: 'a', author: 'Kwame', time: T, body: 'Second' }, { id: 'c', parentId: 'b', author: 'Yuki', time: T, body: 'Third' }, { id: 'd', parentId: 'c', author: 'Priya', body: 'Fourth' },
  { id: 'x', author: 'Gone', removed: true, body: 'secret' }, { id: 'y', parentId: 'x', author: 'Osei', body: 'After gone' },
  { id: 'g', author: 'Mina', time: T, body: 'Mine', mine: true }, { id: 'h', author: 'Ove', body: <b>Bold</b>, mine: true }, { id: 'l', author: 'Lo', body: LONG }]
export const Live = (props: any) => { const [list, set] = useState(L); const ch = (id: string, p: any) => set((a) => a.map((o) => (o.id === id ? { ...o, ...p } : o)))
  return <C aria-label="Comments" id="ct" data-k="1" comments={toCommentTree(list)} avatar={<GlassAvatar name="Me You" aria-hidden />}
    onSend={async (body: string, to: any) => { (w.sent ??= []).push([body, to?.id ?? null]); await wait(w.slow ?? 50); if (w.fails) throw new Error('no'); set((a) => [...a, { id: 'n' + w.sent.length, parentId: to?.id, author: 'Me', body, mine: true }]) }}
    onLike={(c: any, liked: boolean) => { (w.liked ??= []).push(c.id + liked); ch(c.id, { liked, likes: (c.likes ?? 0) + (liked ? 1 : -1) }) }} onEdit={async (c: any, body: string) => { (w.edits ??= []).push(body); await wait(50); if (w.fails) throw 1; ch(c.id, { body, edited: true }) }} onRemove={(c: any) => set((a) => a.filter((o) => o.id !== c.id))} {...props} /> }
export const Zero = () => <Live maxDepth={0} lines={3} menu={(c: any) => <GlassMenuItem onSelect={() => { w.menu = c.id }}>Report</GlassMenuItem>} />
export const One = () => <Live maxDepth={1} defaultRepliesOpen={false} />
export const Read = () => <C aria-label="R" comments={toCommentTree(L)} locale="de" labels={{ removed: 'Weg', replies: (n) => n + ' Antw', edited: 'geändert', like: 'Gefällt' }} onLoadMore={async () => { w.more = (w.more ?? 0) + 1; await wait(1500) }} />
export const Empty = () => <C comments={[]} onSend={() => {}} labels={{ empty: 'Nix', write: 'Schreib' }} />
export const InDialog = () => { const [o, so] = useState(true); return <GlassDialog open={o} onOpenChange={so}><GlassDialogContent><GlassDialogTitle>Talk</GlassDialogTitle><Live /></GlassDialogContent></GlassDialog> }
