// A garden club: what the beds need, talked about under each bed in a dialog, handed on from a row's menu; words of others come in while one writes.
import { useEffect, useRef, useState } from 'react'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { createDrawerController, GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms)), now = Date.now(), H = 36e5
const BEDS = ['Roses', 'Beans', 'Pond edge']
export function App() {
  const [bed, setBed] = useState<string | null>(null), [passed, setPassed] = useState('Roses')
  const [share] = useState(() => createDrawerController())
  const [order, setOrder] = useState('old')
  const [feed, setFeed] = useState<any[]>([0, 1, 2, 3, 4, 5].map((i) => ({ id: 'w' + i, people: [{ name: ['Ada', 'Ben', 'Cem', 'Dina'][i % 4] }], action: 'watered the roses', group: i < 5 ? 'water' : undefined, time: now - (i + 1) * 1 * H, body: i === 5 ? 'The hose has a hole near the tap.' : undefined })))
  const [list, setList] = useState<any[]>([{ id: '1', author: 'Ada', time: now - 3 * H, body: 'The yellow one has spots. '.repeat(14), likes: 2 }, { id: '2', parentId: '1', author: 'Ben', time: now - 2 * H, body: 'Take the leaves off.' }, { id: '3', parentId: '2', author: 'You', mine: true, time: now - H, body: 'Done.' }, { id: '4', parentId: '3', author: 'Ada', time: now - H / 2, body: 'Thank you' }, { id: '5', author: 'You', mine: true, time: now - H / 3, body: 'Who has the key?' }])
  const n = useRef(0);
  (window as any).word = (to?: string) => { const id = 'n' + ++n.current; setList((a) => [...a, { id, parentId: to, author: 'Cem', time: Date.now(), body: 'Word ' + n.current }]); setFeed((f) => [{ id, people: [{ name: 'Cem' }], action: 'wrote about ' + BEDS[0], time: Date.now(), unread: true }, ...f]) }
  const tree = toCommentTree(list), shown = order === 'new' ? [...tree].reverse() : tree
  return <div className="mx-auto flex max-w-2xl flex-col gap-5 p-4 text-neutral-900 dark:text-white">
    <h1 className="text-xl font-semibold">Garden</h1>
    <GlassPanel className="p-3"><ul>{BEDS.map((b) => <li key={b} className="flex flex-wrap items-center gap-2 p-1.5"><span className="w-full sm:w-auto sm:flex-1">{b}</span><GlassButton size="sm" onClick={() => setBed(b)}>Talk about {b}</GlassButton><GlassMenu><GlassMenuTrigger size="sm">More on {b}</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { setPassed(b); share.open() }}>Hand on</GlassMenuItem><GlassMenuItem onSelect={() => setBed(b)}>Talk</GlassMenuItem></GlassMenuContent></GlassMenu></li>)}</ul></GlassPanel>
    <GlassPanel className="p-5"><GlassActivityFeed aria-label="What happened" hold={!feed[0]?.mine} items={feed} onLoadMore={async () => { await wait(300); throw new Error('no') }} /></GlassPanel>
    <GlassDialog open={!!bed} onOpenChange={(o) => !o && setBed(null)}><GlassDialogContent><GlassDialogTitle>{bed}</GlassDialogTitle>
      <GlassTabs aria-label="Order" size="sm" value={order} onValueChange={setOrder} options={[{ value: 'old', label: 'Oldest' }, { value: 'new', label: 'Newest' }]} />
      <div className="min-h-0 overflow-y-auto p-1"><GlassCommentThread aria-label="Talk" lines={2} avatar={<GlassAvatar name="You" aria-hidden />} comments={shown} onSend={async (body, to) => { await wait(500); const id = 'y' + ++n.current; setList((a) => [...a, { id, parentId: to?.id, author: 'You', mine: true, time: Date.now(), body }]); setFeed((f) => [{ id, mine: true, people: [{ name: 'You' }], action: 'answered', time: Date.now() }, ...f]); say('sent ' + body) }} onEdit={async ({ id }, body) => { await wait(300); if (body === 'bad') throw new Error('x'); setList((a) => a.map((x) => (x.id === id ? { ...x, body, edited: true } : x))) }}
        onRemove={({ id }) => setList((a) => (a.some((x) => x.parentId === id) ? a.map((x) => (x.id === id ? { ...x, removed: true } : x)) : a.filter((x) => x.id !== id)))} menu={(c) => <GlassMenuItem onSelect={() => { setPassed(String(c.author)); share.open() }}>Hand on</GlassMenuItem>} /></div></GlassDialogContent></GlassDialog>
    <GlassShareSheet controller={share}><GlassShareSheetContent title={passed} url={`/beds/${passed}`}><GlassShareSheetRow label="People">{['Ada', 'Ben', 'Cem', 'Dina', 'Eli', 'Fay', 'Gus', 'Hana'].map((p) => <GlassShareSheetTarget key={p} label={p} shape="circle" onSelect={async () => { await wait(300); say('to ' + p); toast(passed + ' went to ' + p) }} />)}</GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say(t)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
    <GlassToaster />
  </div>
}
