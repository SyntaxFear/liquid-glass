import { Activity, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassPdfViewer, type GlassPdfDocument } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = window as any
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const say = (what: string, x?: unknown) => { (w.said ??= []).push(x === undefined ? what : [what, x]) }
type Order = { id: number; name: string }
const page = (from: number, n: number): Order[] => Array.from({ length: n }, (_, i) => ({ id: from + i, name: `Order ${from + i}` }))
/** A store as zustand's or redux's: the page is told at once. */
function store<T extends object>(first: T) { let s = first; const hear = new Set<() => void>(); return { get: () => s, set: (x: Partial<T>) => { s = { ...s, ...x }; hear.forEach((h) => h()) }, use: () => useSyncExternalStore((h) => (hear.add(h), () => void hear.delete(h)), () => s) } }
const orders = store({ items: page(1, 30), more: true })
const loadMore = async () => { await wait(300); const all = [...orders.get().items, ...page(orders.get().items.length + 1, 10)]; orders.set({ items: all, more: all.length < 50 }) }
export function Store() {
  const { items, more } = orders.use(), [q, setQ] = useState('')
  const found = items.filter((o) => o.name.toLowerCase().includes(q))
  return <div className="w-80"><GlassInput aria-label="Search" value={q} onValueChange={setQ} /><GlassVirtualList aria-label="Orders" items={found} itemKey={(o) => o.id} onReachEnd={more && !q ? loadMore : undefined} className="h-72">{(o) => <GlassItem title={o.name} />}</GlassVirtualList></div>
}
/** With useState, and something still done after the list has it. */
export function State() {
  const [items, setItems] = useState(() => page(1, 30)), [more, setMore] = useState(true), [q, setQ] = useState(''), after = Number(new URLSearchParams(location.search).get('zz') ?? 1)
  const load = async () => { await wait(300); const all = [...items, ...page(items.length + 1, 10)]; setItems(all); setMore(all.length < 50); if (after) await wait(50) }
  const found = items.filter((o) => o.name.toLowerCase().includes(q))
  return <div className="w-80"><GlassInput aria-label="Search" value={q} onValueChange={setQ} /><GlassVirtualList aria-label="Orders" items={found} itemKey={(o) => o.id} onReachEnd={more && !q ? load : undefined} className="h-72">{(o) => <GlassItem title={o.name} />}</GlassVirtualList></div>
}
export function Film() {
  const [src, set] = useState<string>()
  return <div><button data-make="" onClick={async () => { const c = document.createElement('canvas'); c.width = 320; c.height = 200; const g = c.getContext('2d')!; const s = c.captureStream(20); const r = new MediaRecorder(s); const parts: any[] = []; r.ondataavailable = (e) => parts.push(e.data); r.start(); for (let i = 0; i < 20; i++) { g.fillStyle = `hsl(${i * 18} 80% 50%)`; g.fillRect(0, 0, 320, 200); await wait(50) } r.stop(); await new Promise((d) => (r.onstop = d)); set(URL.createObjectURL(new Blob(parts, { type: 'video/webm' }))) }}>make</button>{src && <GlassMagnifier live rest={{ x: 50, y: 50 }} className="aspect-video w-80"><video src={src} autoPlay muted loop playsInline /></GlassMagnifier>}</div>
}
const paper = (n: number): GlassPdfDocument => ({ numPages: n, getPage: async (i) => ({ getViewport: ({ scale }) => ({ width: 420 * scale, height: 595 * scale, transform: [scale, 0, 0, -scale, 0, 595 * scale] }), render: ({ canvas }: any) => { const g = canvas.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, canvas.width, canvas.height); g.fillStyle = '#000'; g.fillText('Sheet ' + i, 20, 40); return { promise: Promise.resolve(), cancel() {} } }, getTextContent: async () => ({ items: [], styles: {} }) }) })
const loadPaper = async () => paper(9)
const D = [{ h: 'Mill', a: 40, b: 3 }, { h: 'Pier', a: 60, b: 5 }, { h: 'Hill', a: 80, b: 9 }]
const COM = [{ id: 'a', author: 'Ana Beridze', body: 'First of all.', mine: true, likes: 2, replies: [{ id: 'b', author: 'Kwame Osei', body: 'An answer.' }] }, { id: 'c', author: 'Lena Fischer', body: 'Another.' }]
const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#48c"/><circle cx="300" cy="200" r="90" fill="#fff"/></svg>')}`
const ONE: Record<string, (p?: any) => ReactNode> = {
  transfer: (p) => <GlassTransferList aria-label="For the room" filterable name="room" options={['tea', 'coffee', 'milk'].map((v) => ({ value: v, label: v }))} defaultValue={['tea']} {...p} />,
  top: (p) => <GlassBackToTop {...p} />,
  pdf: (p) => <GlassPdfViewer src="a" load={loadPaper} onPageChange={(n) => say('page', n)} className="h-96" {...p} />,
  island: (p) => <GlassDynamicIsland activities={[{ id: 'timer', label: 'Pasta timer', trailing: '4:32', content: <div>Pasta <input aria-label="note" /></div> }, { id: 'song', label: 'Now playing', leading: 'x', content: 'Song' }]} {...p} />,
  confetti: (p) => <GlassConfetti active={false} {...p}><button type="button">Send</button></GlassConfetti>,
  scatter: (p) => <GlassScatterPlot data={D} x="a" y="b" label="h" xLabel="Size" yLabel="Price" height={200} {...p} />,
  theme: (p) => <GlassThemeSwitcher {...p} />,
  tabs: (p) => <GlassBrowserTabs aria-label="Files" defaultItems={[{ value: 'n', label: 'Trip notes' }, { value: 'b', label: 'Budget' }, { value: 'p', label: 'Photos' }]} {...p}><GlassBrowserTabsPanel value="n">Notes <input aria-label="n" /></GlassBrowserTabsPanel><GlassBrowserTabsPanel value="b">Budget panel</GlassBrowserTabsPanel></GlassBrowserTabs>,
  signin: (p) => <GlassSignInButtons onSignIn={() => wait(400)} {...p}><GlassSignInButton value="a">Apple</GlassSignInButton><GlassSignInButton value="g">Google</GlassSignInButton></GlassSignInButtons>,
  duration: (p) => <GlassDurationPicker aria-label="Time" defaultValue={5400000} intro={false} {...p} />,
  thread: (p) => <GlassCommentThread comments={COM} onSend={(t, to) => say('send', [t, to?.id])} onLike={() => {}} {...p} />,
  mag: (p) => <GlassMagnifier className="aspect-[3/2] w-60" rest={{ x: 50, y: 50 }} {...p}><img src={PIC} alt="lake" /></GlassMagnifier>,
  list: (p) => <GlassVirtualList aria-label="Orders" items={page(1, 200)} itemKey={(o: any) => o.id} className="h-56" {...p}>{(o: any) => <GlassItem title={o.name} onClick={() => say('row', o.id)} />}</GlassVirtualList>,
}
export function Refs() {
  const [n, set] = useState(''), [el, setEl] = useState<any>(null), [, tick] = useState(0), renders = useRef(0); w.put = (x: string) => { renders.current = 0; w.calls = 0; set(x) }; w.tick = () => tick((x) => x + 1); renders.current++; w.renders = renders.current; w.el = el?.tagName
  const fn = useRef((e: any) => { w.calls++; setEl(e) })
  return <div className="w-[600px]">{n && <div key={n}>{ONE[n]({ ref: fn.current })}</div>}</div>
}
export function Two() { const [n, set] = useState(''); const [ps, sp] = useState<any>({}); w.putp = sp; w.put = set; return <div className="flex gap-6">{n && [0, 1].map((i) => <div key={n + i} data-side={i} className="w-[460px]">{ONE[n](n === 'top' ? { after: 100, position: i ? 'bottom-start' : 'bottom-end' } : ps)}</div>)}<div style={{ height: 2000 }} /></div> }
export function Route() { const [s, set] = useState<any>({ n: '', on: true, p: {} }); w.put = (x: any) => set((o: any) => ({ ...o, ...x })); return <div className="w-[600px]"><p>page</p>{s.n && (s.activity ? <Activity mode={s.on ? 'visible' : 'hidden'}><div data-k="">{ONE[s.n](s.p)}</div></Activity> : s.on && <div data-k="">{ONE[s.n](s.p)}</div>)}<div style={{ height: 2000 }} /></div> }
export const Live = () => <div>{ONE.mag({ live: true })}<div style={{ height: 3000 }} /></div>
