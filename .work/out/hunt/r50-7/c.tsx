import { useEffect, useState } from 'react'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'

const W = () => window as any
const log = (...a: any[]) => { (W().heard ??= []).push(a) }
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const H = 36e5
const BEGIN: any[] = [
  { id: 'a', author: 'Ana', time: Date.now() - 5 * H, body: 'The bridge is closed.\nThe bus goes by the lake.', likes: 12, liked: true, href: '#ana', badge: <i>Guide</i> },
  { id: 'b', parentId: 'a', author: 'Kwame', time: new Date(Date.now() - 4 * H).toISOString(), body: 'How long is that?', likes: 1 },
  { id: 'c', parentId: 'b', author: 'Ana', body: 'Forty minutes.' },
  { id: 'd', parentId: 'c', author: 'Lia', body: 'Too long.' },
  { id: 'e', parentId: 'd', author: 'Mina', body: 'Not with breakfast.', mine: true, edited: true },
  { id: 'f', author: 'Mina', body: <b>Bold words</b>, mine: true },
  { id: 'g', author: 'Mina', body: 'Is there a place for bicycles on that bus? '.repeat(9), mine: true },
  { id: 'h', author: 'Gone', removed: true }, { id: 'i', parentId: 'h', author: 'Tom', body: 'I agree.' },
]
export function Thread() {
  const [comments, setComments] = useState(BEGIN)
  const [v, setV] = useState<any>({})
  useEffect(() => void Object.assign(W(), { use: setV, set: setComments }), [])
  return (
    <div className="mx-auto max-w-lg p-4">
      <GlassCommentThread
        aria-label="Comments"
        comments={toCommentTree(comments)}
        onSend={async (body, to) => {
          log('send', body, to?.id ?? null)
          await wait(300)
          if (body.includes('fail')) throw new Error('no')
          setComments((all) => [...all, { id: 'n' + all.length, parentId: to?.id, author: 'Mina', time: Date.now(), body, mine: true }])
        }}
        onLike={(c, liked) => { log('like', c.id, liked); setComments((all) => all.map((x) => (x.id === c.id ? { ...x, liked, likes: (x.likes ?? 0) + (liked ? 1 : -1) } : x))) }}
        onEdit={(c, body) => { log('edit', c.id, body); setComments((all) => all.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x))) }}
        onRemove={(c) => { log('remove', c.id); setComments((all) => all.filter((x) => x.id !== c.id)) }}
        {...v}
      />
    </div>
  )
}
export const InDialog = () => <div className="p-6"><GlassDialog><GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Photo</GlassDialogTitle><GlassCommentThread aria-label="Comments" comments={toCommentTree(BEGIN)} onSend={(b) => log(b)} /></GlassDialogContent></GlassDialog></div>
export const Read = () => {
  const [more, setMore] = useState(true)
  return <div className="max-w-md p-4"><GlassCommentThread comments={toCommentTree(BEGIN)} maxDepth={0} lines={2} menu={(c) => <GlassMenuItem onSelect={() => log('report', c.id)}>Report</GlassMenuItem>} onLoadMore={more ? async () => { await wait(300); setMore(false) } : undefined} labels={{ to: 'an', readMore: 'Mehr lesen', loadMore: 'Weitere', like: 'Gefällt mir' }} /><GlassCommentThread aria-label="none" comments={[]} /></div>
}
const SPACES = [{ value: 'harbour', name: 'Harbour', detail: '24 members', src: '/nope.png' }, { value: 'home', name: 'Personal', detail: 'Just you' }, { value: 'studio', name: 'North Studio', color: '#7c3aed' }, { value: 'old', name: 'Old Firm', disabled: true }]
export function Spaces() {
  const [workspace, setWorkspace] = useState<string | null>('home')
  const [list, setList] = useState(SPACES)
  const [v, setV] = useState<any>({})
  useEffect(() => void Object.assign(W(), { use: setV, list: setList, setWorkspace }), [])
  return (
    <div className="flex flex-wrap items-center gap-4 p-6 pb-96">
      <span data-w="own"><GlassWorkspaceSwitcher workspaces={list} value={workspace} onValueChange={setWorkspace} onAdd={() => log('add')} {...v} /></span>
      <span data-w="wait"><GlassWorkspaceSwitcher workspaces={list} label="Team" onValueChange={async (x) => { log(x); await wait(700); if (x === 'studio') throw new Error('no') }} heading={null}><GlassMenuItem onSelect={() => log('manage')}>Manage</GlassMenuItem></GlassWorkspaceSwitcher></span>
      <span data-w="compact"><GlassWorkspaceSwitcher workspaces={list} compact variant="plain" size="lg" defaultValue="studio" onValueChange={() => wait(700)} /></span>
      <span data-w="none"><GlassWorkspaceSwitcher workspaces={list} defaultValue={null} size="sm" /></span>
      <span data-w="trig"><GlassWorkspaceSwitcher workspaces={list} trigger={<button>Mine <GlassAvatar name="x" aria-hidden /></button>} /></span>
      <span data-w="off"><GlassWorkspaceSwitcher workspaces={list} disabled /></span>
    </div>
  )
}
const houses = [
  { km: 2.4, price: 140, name: 'Mill House', place: 'In town' },
  { km: 0.9, price: 210, name: 'Pier House', place: 'By the water' },
  { km: 7.8, price: 65, name: 'Summit House', place: 'In the hills' },
]
export function Scatter() {
  const [data, setData] = useState<any[]>(houses)
  const [v, setV] = useState<any>({})
  useEffect(() => void Object.assign(W(), { use: setV, data: setData }), [])
  return <div className="p-6"><GlassScatterPlot aria-label="Houses by distance and price" data={data} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" onActiveChange={(i: any) => log(i)} {...v} /><p>after</p></div>
}
export const Pic = () => (
  <div className="grid grid-cols-2 items-start gap-6 p-6"><div className="grid gap-4"><GlassWorkspaceSwitcher workspaces={SPACES} defaultValue="home" defaultOpen onAdd={() => {}} /></div>
    <div className="grid gap-6"><GlassScatterPlot aria-label="Houses" data={houses} x="km" xLabel="Distance" y="price" yLabel="A night" label="name" group="place" defaultActive={0} /><GlassCommentThread aria-label="Comments" onLike={() => {}} onSend={() => {}} comments={toCommentTree(BEGIN.slice(0, 5))} /></div></div>
)
