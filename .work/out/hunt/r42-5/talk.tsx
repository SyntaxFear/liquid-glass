import { useEffect, useMemo, useState } from 'react'
import { GlassCommentThread, toCommentTree, type GlassComment } from '@/components/liquid-glass/glass-comment-thread'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { createConfirm, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const W = (typeof window === 'undefined' ? {} : window) as any
W.log = []
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
type Row = Omit<GlassComment, 'replies'> & { parentId?: string | null }
const LONG = 'The path from the upper hut is closed after the rain, and the ranger says that it stays so until the end of the month. Those who come from the north side can still go by the old mill, but it takes two hours more and there is no water on the way. Take enough with you, and tell the hut when you mean to be there.'
const FIRST: Row[] = [
  { id: 'a', author: 'Ana Beridze', time: Date.now() - 7.2e6, body: 'The bridge is closed until May.', likes: 4 },
  { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: Date.now() - 3.6e6, body: 'Then we go round by the lake.', likes: 1, liked: true },
  { id: 'c', parentId: 'b', author: 'You', time: Date.now() - 6e5, body: 'That is two hours more.', mine: true },
  { id: 'd', parentId: 'c', author: 'Yuki Ono', time: Date.now() - 5e5, body: 'Deep answer.' },
  { id: 'e', author: 'You', time: Date.now() - 9e6, body: LONG, mine: true },
  { id: 'f', author: 'Maximiliane von und zu Hohenlohe-Schillingsfürst', time: Date.now() - 9e7, body: 'https://example.com/a/very/long/address/that/does/not/break/anywhere/at/all/because/it/has/no/spaces' },
]
function useTalk(first: Row[]) {
  const [rows, set] = useState(first)
  const [more, setMore] = useState(true)
  const [ask] = useState(() => createConfirm())
  const props = {
    comments: useMemo(() => toCommentTree(rows), [rows]),
    onSend: async (body: string, to: GlassComment | null) => { W.log.push(`send ${to?.id ?? '-'} ${body}`); await wait(700); if (W.fail) throw new Error('no'); set((all) => [...all, { id: 'n' + all.length, parentId: to?.id, author: 'You', time: Date.now(), body, mine: true }]) },
    onLike: (c: GlassComment, liked: boolean) => set((all) => all.map((r) => (r.id === c.id ? { ...r, liked, likes: (r.likes ?? 0) + (liked ? 1 : -1) } : r))),
    onEdit: async (c: GlassComment, body: string) => { await wait(700); if (W.fail) throw new Error('no'); set((all) => all.map((r) => (r.id === c.id ? { ...r, body, edited: true } : r))) },
    onRemove: async (c: GlassComment) => { if (!(await ask())) return; await wait(400); set((all) => (all.some((r) => r.parentId === c.id) ? all.map((r) => (r.id === c.id ? { ...r, removed: true } : r)) : all.filter((r) => r.id !== c.id))) },
    onLoadMore: more ? async () => { await wait(700); if (W.fail) throw new Error('no'); set((all) => [...all, ...[1, 2, 3].map((i) => ({ id: 'm' + i, author: 'Older ' + i, time: Date.now() - 9e8, body: 'Older words ' + i }))]); setMore(false) } : undefined,
  }
  W.drop = (id: string) => set((all) => all.filter((r) => r.id !== id))
  const dialog = <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Delete this comment?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose value="confirm">Delete it</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  return { props, dialog }
}
function Side() { const { props, dialog } = useTalk(FIRST.slice(0, 3)); return <><GlassCommentThread aria-label="Task" {...props} maxDepth={0} />{dialog}</> }
export function Talk() {
  const { props, dialog } = useTalk(FIRST)
  const [closed, setClosed] = useState(false)
  useEffect(() => { W.setClosed = setClosed }, [])
  return (
    <>
      <GlassNavbar className="sticky top-3 z-30"><GlassNavbarBrand href="#">Hut trip</GlassNavbarBrand></GlassNavbar>
      <main className="mx-auto max-w-2xl p-4 pt-8">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <GlassSheet><GlassSheetTrigger asChild><GlassButton>Open the task</GlassButton></GlassSheetTrigger><GlassSheetContent side="right"><GlassSheetTitle>Task</GlassSheetTitle><GlassSheetBody><Side /></GlassSheetBody></GlassSheetContent></GlassSheet></div>
        <GlassPanel className="p-5">
          <GlassCommentThread id="talk" aria-label="Comments" {...props} onSend={closed ? undefined : props.onSend} avatar={<GlassAvatar name="You" aria-hidden />} lines={3} menu={(c) => (c.mine ? null : <GlassMenuItem onSelect={() => W.log.push('report ' + c.id)}>Report</GlassMenuItem>)} />
        </GlassPanel>
        {dialog}
      </main>
    </>
  )
}
