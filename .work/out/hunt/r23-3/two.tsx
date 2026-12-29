import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
const w = globalThis as any
function useBusy(ms = 100) { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(t) }, []); return n }

export function Menu() {
  const n = useBusy()
  return <div className="p-4 ps-60" data-n={n}><GlassUserMenu user={{ name: 'Ana Beridze', email: 'ana@example.com', src: undefined }}><GlassMenuItem onSelect={() => { w.set = 1 }}>Settings</GlassMenuItem><GlassMenuItem>Billing</GlassMenuItem><GlassMenuSeparator /><GlassUserMenuAccounts value="a" accounts={[{ value: 'a', name: 'Ana' }, { value: 'b', name: 'Bo' }]} /><GlassMenuItem>Sign out</GlassMenuItem></GlassUserMenu></div>
}
export function SignOut() {
  const [u, set] = useState<any>({ name: 'Ana Beridze', email: 'a@b.c' }); const [d, setD] = useState(false)
  return <div className="p-4 ps-60"><button id="before">Before</button>{u ? <GlassUserMenu user={u}><GlassMenuItem onSelect={() => setD(true)}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => set(null)}>Sign out</GlassMenuItem></GlassUserMenu> : <GlassButton onClick={() => set({ name: 'Bo' })}>Sign in</GlassButton>}<button id="after" onClick={() => { w.after = (w.after ?? 0) + 1 }}>After</button>
    <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle><input id="in" /></GlassDialogContent></GlassDialog></div>
}
export function Follow() {
  const n = useBusy(); const [p, set] = useState<boolean | undefined>(undefined); useEffect(() => { w.load = set }, [])
  return <div className="flex gap-4 p-4" data-n={n}><GlassFollowButton id="a" aria-label="Follow Ana" pressed={p} onPressedChange={(x) => { (w.said ??= []).push(x); set(x) }} /><GlassFollowButton id="b" variant="soft" aria-label="Follow Bo" defaultPressed icon={<b>+</b>} onPressedChange={() => new Promise((_, no) => setTimeout(no, 400))} /></div>
}
export function Spot() {
  const n = useBusy()
  return <GlassSpotlightGroup className="grid w-[600px] grid-cols-3 gap-3">{[1, 2, 3].map((i) => <GlassSpotlightCard key={i} className="p-5"><a href="#x">Card {i}</a> {n}</GlassSpotlightCard>)}</GlassSpotlightGroup>
}
export function Tickets() {
  const ok = false
  return <div className="flex w-[560px] flex-col gap-4">
    <GlassTicket id="t0" title="A" details={[{ label: 'Date', value: '14 Feb' }]} code="x" number="1" />
    <GlassTicket id="t1" title="A" details={[{ label: 'Date', value: '14 Feb' }]} code="x" number="1">{ok && <GlassSoftButton>Add</GlassSoftButton>}</GlassTicket>
    <GlassTicket id="t2" title="A" description="" details={[{ label: 'Date', value: '14 Feb' }]} code="x" number="1" />
  </div>
}
export function Lock() {
  const n = useBusy(); const [l, set] = useState(true); const [there, setT] = useState(true); useEffect(() => { w.there = setT }, [])
  return <div data-n={n}><button id="lock" onClick={() => { w.locks = (w.locks ?? 0) + 1; set(true) }}>Lock</button><div style={{ height: 2000 }}>tall</div>{there && <GlassLockScreen locked={l} onLockedChange={(x) => { (w.said ??= []).push(x); set(x) }}><p>One message</p></GlassLockScreen>}</div>
}
export function Code() {
  const n = useBusy(); const [l, set] = useState(false)
  return <div data-n={n}><button id="lock" onClick={() => { w.locks = (w.locks ?? 0) + 1; set(true) }}>Lock</button><GlassLockScreen locked={l} onLockedChange={set} check={(c) => c === '1234'} /></div>
}
export function Code2() {
  const [l, set] = useState(false)
  return <div><button id="lock" onClick={() => { w.locks = (w.locks ?? 0) + 1; set(true) }}>Lock</button><GlassLockScreen locked={l} onLockedChange={set} check={(c) => new Promise((yes) => setTimeout(() => yes(c === '1234'), 150))} /></div>
}
export function Result() {
  const n = useBusy(); const [k, set] = useState<any>('pending'); useEffect(() => { w.kind = set }, [])
  return <GlassResultPage kind={k} title={k === 'done' ? 'Paid' : 'Waiting'} details={<p>Facts</p>} actions={<><GlassResultPageAction asChild><a href="#t">Go {n % 2 ? '' : ''}</a></GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => { w.q = (w.q ?? 0) + 1 }}>Again</GlassResultPageAction></>}>On their way.</GlassResultPage>
}
const t0 = Date.now()
const five = ['Ana', 'Kwame', 'Mina', 'Yuki', 'Li']
export function Feed() {
  const n = useBusy(); const [more, set] = useState<any[]>([]); useEffect(() => { w.more = set }, [])
  return <div className="w-96"><GlassActivityFeed aria-label="A" hold data-n={n} items={[...more, ...five.map((name, i) => ({ id: `l${i}`, people: [{ name }], action: 'liked Harbour', group: 'g', time: t0 - i * 1e6 })), { id: 'z', people: [{ name: 'Zoe' }], action: <>moved <a href="#q">it</a></>, time: t0 - 3 * 864e5 }]} onLoadMore={() => new Promise((r) => setTimeout(r, 300))} /></div>
}
export function FeedTwice() {
  const [items, set] = useState<any[]>([1, 2, 3].map((i) => ({ id: `${i}`, people: [{ name: `P${i}` }], action: 'did', time: null, body: false }))); useEffect(() => { w.items = set }, [])
  return <div className="w-96"><GlassActivityFeed aria-label="A" items={items} /></div>
}
const tile = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="250" height="250" fill="tan"/></svg>'
export function Maps() {
  const n = useBusy(); const [s, set] = useState<string | null>(null); const [h, hide] = useState(false); const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.hide = hide; w.map = ref }, [])
  return <div style={h ? { display: 'none' } : undefined} data-n={n}><GlassMap ref={ref} aria-label="Shops" className="h-96 w-[600px]" tiles={({ z, x, y }) => `${tile}#${z}${x}${y}`} places={[{ id: 'a', label: 'Old Town', lat: 41.69, lng: 44.8, detail: <input id="f" /> }, { id: 'b', label: 'Lake', lat: 41.72, lng: 44.75 }, { id: 'c', label: 'Hill', lat: 41.7, lng: 44.78 }]} shapes={[{ points: [[41.69, 44.8], [41.72, 44.75]] }]} selected={s} onSelectedChange={(x) => set(x)} onValueChange={(v) => { w.v = v; w.steps = (w.steps ?? 0) + 1 }} /></div>
}
export function MapTwice() {
  const ref = useRef<GlassMapHandle>(null); useEffect(() => { w.map = ref }, [])
  return <GlassMap ref={ref} aria-label="Shops" className="h-96 w-[600px]" cluster={false} places={[{ id: 'a', label: 'One', lat: 41.69, lng: 44.8 }, { id: 'a', label: 'Two', lat: 41.72, lng: 44.75 }]} />
}
