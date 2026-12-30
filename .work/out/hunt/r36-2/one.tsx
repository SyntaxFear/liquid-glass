// Steps 2 to 4 for Virtual List, Result Page, Viewer 360.
import { useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenuItem as GlassDropdownMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassResultPage, GlassResultPageAction, type GlassResultPageKind } from '@/components/liquid-glass/glass-result-page'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const w = window as any
type P = { id: number; name: string }
const people = (n: number, from = 0): P[] => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Person ${from + i}` }))
const OnOff = ({ name }: { name: string }) => { const [on, set] = useState(false); return <button role="switch" aria-label={name} aria-checked={on} onClick={() => set(!on)}>{on ? 'on' : 'off'}</button> }
const log = (k: string, v?: unknown) => (w.log ??= []).push(v === undefined ? k : `${k} ${JSON.stringify(v)}`)

export const List = () => {
  const [items, set] = useState(() => people(200)); const [on, show] = useState(true); const [q, ask] = useState(''); const [list] = useState(() => createVirtualListController())
  w.set = set; w.show = show; w.ask = ask; w.list = list; w.people = people
  const seen = useMemo(() => items.filter((p) => p.name.includes(q)), [items, q])
  return on ? <GlassVirtualList aria-label="People" items={seen} itemKey={(p) => p.id} controller={list} className="h-80 w-96">{(p) => <GlassItem title={p.name} actions={<OnOff name={`On ${p.id}`} />} />}</GlassVirtualList> : <p>gone</p>
}
/** Pages of 10 from a server, a search over them. */
export const Pages = () => {
  const [items, set] = useState<P[]>([]); const [end, stop] = useState(false); const [q, ask] = useState('')
  const load = async () => { log('load', items.length); const from = items.length; await new Promise((r) => setTimeout(r, w.wait ?? 150)); if (w.fail) { w.fail = false; throw new Error('off') } set((old) => (old.length === from ? [...old, ...people(10, from)] : old)); if (from >= 40) stop(true) }
  w.reset = () => { set([]); stop(false) }; w.ask = ask; w.n = items.length
  return <div className="flex gap-4"><GlassVirtualList aria-label="A" items={items} itemKey={(p) => p.id} onReachEnd={end ? undefined : () => load().catch(() => {})} className="h-80 w-72">{(p) => <GlassItem title={p.name} />}</GlassVirtualList>
    <GlassVirtualList aria-label="B" items={items} itemKey={(p) => p.id} className="h-80 w-72">{(p) => <GlassItem title={p.name} />}</GlassVirtualList></div>
}
export const Menus = () => {
  const [items, set] = useState(() => people(30)); const [sheet, open] = useState(false); w.sheet = open
  return <><GlassVirtualList aria-label="Files" items={items} itemKey={(p) => p.id} className="h-80 w-96">{(p) => <GlassItem title={p.name} actions={<GlassDropdownMenu><GlassDropdownMenuTrigger asChild><GlassButton size="sm" aria-label={`More ${p.id}`}>…</GlassButton></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => set((l) => l.filter((x) => x !== p))}>Remove</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => set((l) => [p, ...l.filter((x) => x !== p)])}>To the top</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>} />}</GlassVirtualList>
    <GlassSheet open={sheet} onOpenChange={open}><GlassSheetContent><GlassSheetTitle>Files</GlassSheetTitle><GlassVirtualList variant="bare" aria-label="Files 2" items={items} itemKey={(p) => p.id} className="h-72">{(p) => <GlassItem title={p.name} />}</GlassVirtualList></GlassSheetContent></GlassSheet></>
}
export const Result = () => {
  const [kind, set] = useState<GlassResultPageKind>('pending'); const [on, show] = useState(true); w.kind = set; w.show = show
  return <div className="w-[36rem]">{on && <GlassResultPage autoFocus kind={kind} title={{ pending: 'Paying', done: 'Paid', error: 'Not paid', warning: 'Paid in part' }[kind]} actions={kind === 'pending' ? undefined : kind === 'error' ? <GlassResultPageAction onClick={() => { log('again'); set('pending') }}>Try again</GlassResultPageAction> : <GlassResultPageAction asChild><a href="#home">Home</a></GlassResultPageAction>}>Card ending in 4242.</GlassResultPage>}<button id="other">other</button></div>
}
export const Awaits = () => <GlassResultPage kind="error" title="Not paid" actions={<GlassResultPageAction onClick={async () => { log('press'); await new Promise((r) => setTimeout(r, 600)); if (!w.good) throw new Error('no') }}>Try again</GlassResultPageAction>} />
const pic = (n: number, c = '#dde') => Array.from({ length: n }, (_, i) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="200" height="200" fill="${c}"/><rect x="0" y="0" width="${(200 * (i + 1)) / n}" height="40" fill="#0a84ff"/></svg>`)}`)
const [oak, ash, few] = [pic(24), pic(24, '#a52'), pic(8, '#2a5')]
export const View = () => {
  const [images, set] = useState(oak); const [on, show] = useState(true); const [v, turn] = useState(0); w.images = (n: string) => set({ oak, ash, few, none: [] as string[], one: oak.slice(0, 1) }[n]!); w.show = show; w.turn = turn; w.v = v
  return <div className="flex gap-4">{on && <GlassViewer360 images={images} alt="Chair" autoPlay={w.auto} value={w.own ? undefined : v} onValueChange={(n) => { log('v', n); turn(n) }} onValueCommit={(n) => log('commit', n)} className="w-60" />}<GlassViewer360 images={oak} alt="Other" className="w-60" /></div>
}
