import { useState, useEffect } from 'react'
import { files, log, comments, PIC } from './parts'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const w = window as any
/** Files from a server: sorted, filtered, one renamed, one gone; two on a page, one in a Sheet over the other. */
export function Quick() {
  const [list, set] = useState(files); const [on, show] = useState(true); const [idx, setIdx] = useState(0)
  w.set = set; w.show = show
  return <div>{on && <GlassQuickLook files={list} onIndexChange={log('i')} onOpenChange={log('open')} actions={(f, i) => <GlassSoftButton size="lg" variant="bare" onClick={() => { log('act')(f.name, i); set(list.filter((x) => x !== f)) }}>Del</GlassSoftButton>}><div data-a="" className="flex flex-wrap">{list.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>}
    <GlassQuickLook files={files} index={idx} onIndexChange={(i) => { log('c')(i); setIdx(i) }}><div data-b="" className="flex flex-wrap">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>
    <GlassSheet><GlassSheetTrigger asChild><GlassButton>Sheet</GlassButton></GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle><GlassQuickLook files={files}><GlassItemGroup data-c="">{files.map((f, i) => <GlassItem key={f.name} asChild title={f.name}><GlassQuickLookItem index={i} /></GlassItem>)}</GlassItemGroup></GlassQuickLook></GlassSheetContent></GlassSheet></div>
}
const flatC = [{ id: 'a', author: 'Ana', time: Date.now() - 1e6, body: 'First', mine: true, likes: 1 }, { id: 'b', parentId: 'a', author: 'Kwame', time: Date.now() - 9e5, body: 'Second' }, { id: 'c', parentId: 'b', author: 'Ana', time: Date.now() - 8e5, body: 'Third', mine: true }, { id: 'e', author: 'Tom', time: Date.now() - 7e5, body: 'Alone' }] as any[]
export function Thread() {
  const [list, set] = useState(flatC); const [on, show] = useState(true); const [ms, setMs] = useState(150); w.set = set; w.show = show; w.ms = setMs
  return <div>{on && <GlassCommentThread aria-label="One" comments={toCommentTree(list)} onSend={async (t, to) => { log('send')(t, to?.id ?? null); await new Promise((r, no) => setTimeout(w.fail ? () => no(new Error('x')) : r, ms)); set((l) => [...l, { id: 'n' + l.length + Math.random(), parentId: to?.id, author: 'Me', time: Date.now(), body: t, mine: true }]) }} onLike={(c, l) => { log('like')(c.id, l); set((all) => all.map((x) => x.id === c.id ? { ...x, liked: l, likes: (x.likes ?? 0) + (l ? 1 : -1) } : x)) }} onEdit={async (c, t) => { log('edit')(c.id, t); await new Promise((r) => setTimeout(r, ms)); set((all) => all.map((x) => x.id === c.id ? { ...x, body: t, edited: true } : x)) }} onRemove={(c) => { log('rm')(c.id); set((all) => all.some((x) => x.parentId === c.id) ? all.map((x) => x.id === c.id ? { ...x, removed: true } : x) : all.filter((x) => x.id !== c.id)) }} />}
    <hr /><GlassCommentThread aria-label="Two" comments={toCommentTree(list)} onSend={log('send2')} /></div>
}
export { PIC, comments, useEffect }
