import { useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, ...v: unknown[]) => void (w[n] = [...(w[n] ?? []), v])
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const form = { onSubmit: (e: any) => { e.preventDefault(); log('form', [...new FormData(e.currentTarget)].length) } }
export const Json = () => { const [d, set] = useState<any>({ a: { b: [1, 2, { name: 'Ana' }] }, 'z z': 'Ana' }); w.data = set; return <form {...form}><GlassJsonViewer title="one" data={d} search="Search" /><GlassJsonViewer title="two" data={{ q: { name: 'Bo' } }} search="Search" /><button type="submit">Send</button><button type="reset">Reset</button></form> }
export const JsonPoll = () => { const [n, set] = useState(0); w.tick = () => set((x) => x + 1); return <GlassJsonViewer title="poll" search="Search" data={{ time: n, list: Array.from({ length: 60 }, (_, i) => ({ id: i, v: i * n })) }} className="h-80 w-96" /> }
const T = '2020-03-04T10:20'
const START = [{ id: 'a', author: 'Ana', time: T, body: 'First', mine: true }, { id: 'b', parentId: 'a', author: 'Bo', time: T, body: 'Second' }, { id: 'c', author: 'Cy', time: T, body: 'Third', mine: true }]
export const Thread = () => { const [l, set] = useState<any[]>(START); w.set = set; return <form {...form}><GlassCommentThread aria-label="C" comments={toCommentTree(l)} onSend={async (body, to) => { log('sent', body, to?.id ?? null); await wait(w.slow ?? 50); if (w.fails) throw new Error('n'); set((all) => [...all, { id: `n${all.length}`, parentId: to?.id, author: 'Me', time: T, body, mine: true }]) }} onEdit={(c, body) => { log('edit', c.id, body); set((all) => all.map((o) => (o.id === c.id ? { ...o, body } : o))) }} onLike={(c, liked) => { log('like', c.id, liked); set((all) => all.map((o) => (o.id === c.id ? { ...o, liked, likes: (o.likes ?? 0) + (liked ? 1 : -1) } : o))) }} onRemove={(c) => set((all) => all.filter((o) => o.id !== c.id))} /><button type="submit">Post form</button></form> }
export const Threads = () => <div className="flex gap-6"><GlassCommentThread aria-label="C1" comments={[{ id: '1', author: 'Ana', body: 'x', time: T }]} onSend={(b) => log('s1', b)} /><GlassCommentThread aria-label="C2" comments={[{ id: '1', author: 'Ana', body: 'y', time: T }]} onSend={(b) => log('s2', b)} /></div>
const e = (id: string, h: number, more: Partial<GlassActivityEntry> = {}): GlassActivityEntry => ({ id, people: [{ name: 'P' + id }], action: 'did ' + id, time: `2020-03-04T${String(h).padStart(2, '0')}:00`, ...more })
export const Feed = () => { const [l, set] = useState<GlassActivityEntry[]>([]); w.items = set; w.e = e; return <form {...form}><GlassActivityFeed aria-label="A" items={l} hold onLoadMore={() => log('more')} /><GlassActivityFeed aria-label="B" items={l} /></form> }
