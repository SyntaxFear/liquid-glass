// Row 3: the same place given other props in one render, against the same props given at first.
import { useState, type ReactNode } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassCallAction, GlassCallControl, GlassCallControls } from '@/components/liquid-glass/glass-call-controls'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
const dot = (n: number) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r={3 + (n % 7)} /><path d={`M4 ${4 + (n % 9)}h16`} /></svg>
const ICONS: any[] = Array.from({ length: 90 }, (_, i) => ({ name: `icon-${i}`, group: ['Places', 'Nature', 'Food'][Math.floor(i / 30)], icon: dot(i) }))
const NOW = Date.now()
const talk: any[] = [
  { id: 'a', author: 'Ana Beridze', time: NOW - 7200000, body: 'The bridge is closed until May.', likes: 4, liked: true, mine: true, replies: [
    { id: 'b', author: 'Kwame Mensah', time: NOW - 3600000, body: 'Then we go round by the lake.', likes: 1, replies: [{ id: 'c', author: 'Yuki Ono', time: NOW - 60000, body: 'That is two hours more, and there is snow.' }] },
  ] },
  { id: 'd', author: 'Tomás Rivera', time: NOW - 100000, body: 'I can drive.' },
]
const q = new URLSearchParams(location.search)

import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const w = window as any, log = (x: any) => ((w.log ??= []).push(x), undefined)
const wait = (ms: number, bad = false) => new Promise((ok, no) => setTimeout(bad ? () => no(new Error('no')) : ok, ms))
const Row = ({ children }: any) => <div className="grid w-[640px] gap-6 p-6">{children}</div>
const f1 = [{ from: 'A', to: 'Budget', value: 3200 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }]
export const Press = () => { const [f, F] = useState(false); const [l, L] = useState({ on: false, n: 9 }); return <Row>
  <GlassFollowButton data-t="hold" pressed={f} onPressedChange={(p) => { log('f' + p); F(p) }} />
  <GlassFollowButton data-t="own" />
  <GlassFollowButton data-t="refuse" onPressedChange={(_, d: any) => d.cancel()} />
  <GlassFollowButton data-t="keep" pressed={false} onPressedChange={() => {}} />
  <GlassFollowButton data-t="fail" onPressedChange={() => wait(200, true)} onPressError={() => log('err')} />
  <GlassLikeButton data-t="lhold" count={l.n} pressed={l.on} onPressedChange={(on) => L({ on, n: l.n + (on ? 1 : -1) })} />
  <GlassLikeButton data-t="lown" count={9} />
  <GlassLikeButton data-t="lrefuse" count={9} onPressedChange={(_, d: any) => d.cancel()} />
  <GlassLikeButton data-t="lfail" count={9} onPressedChange={() => wait(200, true)} />
</Row> }
export const Talk = () => { const [c, set] = useState(talk); w.set = set; w.talk = talk; return <Row><GlassCommentThread comments={c} onSend={(text, to) => { log([text, to?.id]); set((c) => to ? c.map((x: any) => x.id === to.id ? { ...x, replies: [...(x.replies ?? []), { id: 'n', author: 'Me', body: text, mine: true, time: Date.now() }] } : x) : [{ id: 'm', author: 'Me', body: text, mine: true, time: Date.now() }, ...c]) }} onLike={(x, l) => log([x.id, l])} onEdit={(x, t) => log(['edit', x.id, t])} onRemove={(x) => { log(['rm', x.id]); set((c) => c.filter((y: any) => y.id !== x.id)) }} /></Row> }
export const Json = () => { const [d, set] = useState<any>({ user: { name: 'Ana', city: 'Tbilisi' }, items: [{ sku: 'LAMP' }] }); const [e, E] = useState<string[]>(['']); w.json = set; return <Row><GlassJsonViewer data={d} search="Search" /><GlassJsonViewer data={d} expanded={e} onExpandedChange={(x) => { log(x); E(x) }} /><GlassJsonViewer data={d} expanded={['']} onExpandedChange={() => log('no')} /></Row> }
export const Icons = () => { const [s, set] = useState({ icons: ICONS, v: 'icon-3' as string | null }); w.icons = (n: number, v: any) => set({ icons: ICONS.slice(0, n), v }); return <Row><GlassIconPicker icons={s.icons} value={s.v} closeOnSelect={false} onValueChange={(v) => { log(v); set({ ...s, v }) }} /><GlassIconPanel icons={s.icons} value={s.v} onValueChange={() => log('refused')} /></Row> }
export const Stack = () => { const [n, set] = useState(4); const [v, V] = useState(0); w.n = set; w.v = V; const c = Array.from({ length: n }, (_, i) => <article key={i} className="h-24">Card {i}</article>); return <Row><GlassCardStack value={v} onValueChange={(x) => { log(x); V(x) }}>{c}</GlassCardStack><GlassCardStack>{c}</GlassCardStack><GlassCardStack value={1} onValueChange={(x) => log('r' + x)}>{c}</GlassCardStack></Row> }
export const Radial = () => { const [n, set] = useState(5); w.n = set; const a = ICONS.slice(0, n).map((x) => ({ label: x.name, icon: x.icon, onSelect: () => log(x.name) })); return <div className="grid h-[600px] place-items-center"><GlassRadialMenu label="Own" items={a} onOpenChange={(o) => log(o)} /></div> }
export const RadialSheet = () => { const a = ICONS.slice(0, 5).map((x) => ({ label: x.name, icon: x.icon, onSelect: () => log(x.name) })); return <GlassSheet side={(q.get('side') ?? 'bottom') as any}><GlassSheetTrigger data-go="">go</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody><div className="flex h-56 items-end justify-end"><GlassRadialMenu label="Own" defaultOpen items={a} /></div></GlassSheetBody></GlassSheetContent></GlassSheet> }
export const Lock = () => { const [l, L] = useState(true); w.lock = L; return <div className="relative m-4 h-[560px] w-96 overflow-hidden rounded-3xl"><button data-under="" onClick={() => log('under')}>Under</button><GlassLockScreen inline locked={l} codeLength={4} check={(c) => { log(c); return wait(150).then(() => c === '1234') }} onLockedChange={(x) => { log(x); if (!w.refuse) L(x) }} /></div> }
export const Call = () => { const [s, set] = useState<any>({ status: 'Calling…' }); w.call = set; const [m, M] = useState(false); return <Row><GlassCallControls {...s} showLabels><GlassCallControl kind="microphone" pressed={m} onPressedChange={(p) => { log(p); M(p) }} /><GlassCallControl kind="camera" /><GlassCallControl kind="hand" onPressedChange={(_, d: any) => d.cancel()} /><GlassCallAction onAction={() => wait(200, true)} onActionError={() => log('err')} /></GlassCallControls></Row> }
export const Sankey = () => { const [s, S] = useState<any>({ data: f1, a: 'Home' }); w.sankey = S; return <Row><GlassSankeyChart aria-label="Own" data={s.data} defaultActive="Home" onActiveChange={(x) => log(x)} /><GlassSankeyChart data={s.data} active={s.a} onActiveChange={(a) => S({ ...s, a })} /><GlassSankeyChart data={f1} active="Food" onActiveChange={() => {}} /></Row> }
export const Result = () => { const [n, set] = useState(0); w.n = set; return <Row><GlassResultPage key={n > 5 ? 1 : 0} autoFocus kind={n ? 'error' : 'pending'} title={n ? 'No' : 'Wait'} actions={n ? <GlassResultPageAction onClick={() => log('go')}>Try again</GlassResultPageAction> : null} /></Row> }
