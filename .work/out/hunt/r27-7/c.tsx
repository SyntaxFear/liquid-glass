import { useState } from 'react'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
const w = globalThis as any; w.log = []; w.fail = false; w.slow = 300
const now = Date.now(), first = [
  { id: 'a', author: 'Ana Beridze', time: now - 7.2e6, body: 'The bridge is closed until May.\nSee the sign.', likes: 4, liked: true },
  { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: now - 3.6e6, body: 'Then we go round by the lake.', likes: 0 },
  { id: 'c', parentId: 'b', author: 'Yuki Ono', time: now - 1.2e6, body: 'That is two hours more.', mine: true, likes: 1 },
  { id: 'd', parentId: 'c', author: 'Ana Beridze', time: now - 6e5, body: 'Deep answer https://example.org/' + 'x'.repeat(70) },
  { id: 'e', author: 'Yuki Ono', time: now - 5e5, body: 'My own one', mine: true },
  { id: 'f', author: 'Lena', time: now - 4e5, body: 'Last. '.repeat(60) },
] as any[]
/* what a developer writes: a flat list from a server, removed ones kept while they have answers */
function useThread() { const [all, set] = useState(first); let n = all.length
  const wait = () => new Promise<void>((y, no) => setTimeout(() => (w.fail ? no(new Error('net')) : y()), w.slow))
  return { all, props: { comments: toCommentTree(all),
    onSend: async (text: string, to: any) => { w.log.push(['send', text, to?.id ?? null]); await wait(); set((l: any[]) => [...l, { id: 'n' + ++n + Math.random(), parentId: to?.id, author: 'Yuki Ono', time: Date.now(), body: text, mine: true, likes: 0 }]) },
    onLike: (c: any, on: boolean) => set((l: any[]) => l.map((x) => x.id === c.id ? { ...x, liked: on, likes: x.likes + (on ? 1 : -1) } : x)),
    onEdit: async (c: any, text: string) => { w.log.push(['edit', c.id, text]); await wait(); set((l: any[]) => l.map((x) => x.id === c.id ? { ...x, body: text, edited: true } : x)) },
    onRemove: (c: any) => set((l: any[]) => l.some((x) => x.parentId === c.id) ? l.map((x) => x.id === c.id ? { ...x, removed: true } : x) : l.filter((x) => x.id !== c.id)) } } }
export const Talk = () => { const t = useThread(); const [more, setMore] = useState(true)
  return <div className="mx-auto max-w-xl"><GlassCommentThread aria-label="Comments" avatar={<GlassAvatar name="Yuki Ono" aria-hidden />} {...t.props} lines={3} menu={(c) => <GlassMenuItem onSelect={() => w.log.push(['report', c.id])}>Report</GlassMenuItem>} onLoadMore={more ? async () => { await new Promise((r) => setTimeout(r, 200)); setMore(false) } : undefined} /><GlassTextarea placeholder="Plain" /></div> }
export const InPanel = () => { const t = useThread(); return <div className="flex flex-col gap-4 bg-[linear-gradient(120deg,#2563eb,#f59e0b)] p-4"><GlassPanel className="p-5"><GlassCommentThread aria-label="C" {...t.props} /></GlassPanel></div> }
export const InSheet = () => { const t = useThread(); return <GlassSheet><GlassSheetTrigger>Comments</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Comments</GlassSheetTitle><GlassSheetBody><GlassCommentThread {...t.props} aria-label="C" /></GlassSheetBody></GlassSheetContent></GlassSheet> }
