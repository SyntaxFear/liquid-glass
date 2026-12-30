import { StrictMode, useState, useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassCard } from '@/components/liquid-glass/glass-card'

const w = window as any
// ── What the page does ──
const c = (w.cnt = { raf: 0, to: 0, iv: 0, mut: 0 }) as any
const raf = w.requestAnimationFrame.bind(w), caf = w.cancelAnimationFrame.bind(w), st = w.setTimeout.bind(w), ct = w.clearTimeout.bind(w), si = w.setInterval.bind(w), ci = w.clearInterval.bind(w)
const alive = (w.alive = { raf: new Set(), to: new Map(), iv: new Map(), obs: new Set(), lis: new Map() }) as any
w.requestAnimationFrame = (f: any) => { c.raf++; const id = raf((t: number) => { alive.raf.delete(id); f(t) }); alive.raf.add(id); return id }
w.cancelAnimationFrame = (id: number) => { alive.raf.delete(id); caf(id) }
w.setTimeout = (f: any, ms: any, ...a: any[]) => { c.to++; const id = st(() => { alive.to.delete(id); typeof f === 'function' && f(...a) }, ms); alive.to.set(id, `${ms} ${String(f).slice(0, 80)}`); return id }
w.clearTimeout = (id: any) => { alive.to.delete(id); ct(id) }
w.setInterval = (f: any, ms: any, ...a: any[]) => { c.iv++; const id = si(f, ms, ...a); alive.iv.set(id, `${ms} ${String(f).slice(0, 80)}`); return id }
w.clearInterval = (id: any) => { alive.iv.delete(id); ci(id) }
for (const k of ['ResizeObserver', 'IntersectionObserver']) { const O = w[k]; w[k] = class extends O { constructor(...a: any[]) { super(...a) } observe(...a: any[]) { ;(this as any).on ??= new Set(); (this as any).on.add(a[0]); (this as any).k = k; alive.obs.add(this); return super.observe(...a) } unobserve(t: any) { (this as any).on?.delete(t); if (!(this as any).on?.size) alive.obs.delete(this); return super.unobserve(t) } disconnect() { (this as any).on?.clear(); alive.obs.delete(this); return super.disconnect() } } }
const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener, ids = new WeakMap(); let nth = 0
const who = (t: any) => (t === w ? 'window' : t === document ? 'document' : t === document.documentElement ? 'html' : t === document.body ? 'body' : typeof MediaQueryList !== 'undefined' && t instanceof MediaQueryList ? 'media' : t === w.visualViewport ? 'viewport' : null)
const key = (t: any, type: string, f: any, o: any) => { if (!ids.has(f)) ids.set(f, ++nth); if (!ids.has(t)) ids.set(t, ++nth); return `${who(t)} ${type} ${typeof o === 'object' ? !!o?.capture : !!o} ${ids.get(t)} ${ids.get(f)}` }
EventTarget.prototype.addEventListener = function (type: string, f: any, o: any) { const t = this ?? w; if (f && who(t)) { const k = key(t, type, f, o); alive.lis.set(k, String(f).slice(0, 90)); if (o?.once) { const g = () => alive.lis.delete(k); add.call(t, type, g, { once: true, capture: !!o.capture }) } o?.signal?.addEventListener?.('abort', () => alive.lis.delete(k)) } return add.call(t, type, f, o) }
EventTarget.prototype.removeEventListener = function (type: string, f: any, o: any) { const t = this ?? w; if (f && who(t)) alive.lis.delete(key(t, type, f, o)); return rem.call(t, type, f, o) }
w.census = () => { const obs: any = {}; for (const o of alive.obs) obs[o.k] = (obs[o.k] ?? 0) + 1; const lis: any = {}; for (const k of alive.lis.keys()) { const n = k.split(' ').slice(0, 2).join(' '); lis[n] = (lis[n] ?? 0) + 1 } return { nodes: document.querySelectorAll('*').length, obs, lis, raf: alive.raf.size, to: alive.to.size, iv: alive.iv.size, body: document.body.getAttribute('style') + '|' + document.body.className, html: document.documentElement.getAttribute('style'), inert: document.querySelectorAll('[inert]').length, overflow: getComputedStyle(document.documentElement).overflow + getComputedStyle(document.body).overflow } }
const mo = new w.MutationObserver((r: any[]) => { c.mut += r.length; for (const m of r) { const k = `${m.type} ${m.attributeName ?? ''} ${(m.target as any).tagName ?? 'text'}.${String((m.target as any).className?.baseVal ?? (m.target as any).className ?? '').slice(0, 30)}`; (w.muts ??= {})[k] = (w.muts[k] ?? 0) + 1 } }); add.call(w, 'load', () => mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true }))
const say = (what: string, x?: unknown) => { (w.said ??= []).push(x === undefined ? what : [what, x]) }

export async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
export const PIC = (hue: number, n = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="hsl(${hue} 70% 60%)"/><circle cx="300" cy="200" r="90" fill="#fff"/><text x="260" y="210" font-size="40">A${n}</text></svg>`)}`
const wait = (ms: number) => new Promise((d) => st(d, ms))
const D = [{ h: 'Mill', a: 40, b: 3, g: 'x' }, { h: 'Pier', a: 60, b: 5, g: 'y' }, { h: 'Hill', a: 80, b: 9, g: 'x' }, { h: 'Bay', a: 20, b: 1, g: 'y' }]
const COM = [{ id: 'a', author: 'Ana Beridze', time: Date.now() - 3600e3, body: 'First of all.', mine: true, likes: 2, replies: [{ id: 'b', author: 'Kwame Osei', time: Date.now() - 60e3, body: 'An answer.', likes: 1 }] }, { id: 'c', author: 'Lena Fischer', time: Date.now() - 20e3, body: 'Another.', likes: 0 }]
const Clock = () => <span className="size-4 rounded-full bg-orange-500 inline-block" />
export type S = { [k: string]: any }
/** Each, as its page shows it, with everything written in place. */
export const KIT: Record<string, (s: S, i?: number) => ReactNode> = {
  transfer: (s) => <GlassTransferList aria-label="For the room" filterable name="room" options={['tea', 'coffee', 'milk', 'sugar', 'cake', 'fruit'].map((v) => ({ value: v, label: v }))} defaultValue={['tea']} onValueChange={(v) => say('transfer', v)} disabled={s.disabled} className="max-w-xl" />,
  top: (s) => <GlassBackToTop showProgress after={200} onClick={() => say('top')} disabled={s.disabled} />,
  pdf: (s) => <GlassPdfViewer src="/guide.pdf" load={(r) => (say('pdf load'), openPdf(r))} onLoad={() => say('pdf loaded')} onPageChange={(p) => say('pdf page', p)} onZoomChange={(z) => say('pdf zoom', z)} aria-label="Guide" className="h-[28rem] max-w-lg" />,
  island: (s) => <GlassDynamicIsland defaultExpanded={s.open ? 'timer' : null} onExpandedChange={(e) => say('island', e)} activities={[{ id: 'timer', label: 'Pasta timer', leading: <Clock />, trailing: '4:32', content: <div className="p-4">Pasta <input aria-label="note" /></div> }, { id: 'song', label: 'Now playing', leading: <Clock />, content: <div className="p-4">Song</div> }]} />,
  confetti: (s) => <GlassConfetti active={s.active ?? true} count={60} onEnd={() => say('confetti end')}><button type="button">Send</button></GlassConfetti>,
  scatter: (s) => <GlassScatterPlot data={D.map((d) => ({ ...d }))} x={(d) => d.a} y={(d) => d.b} label={(d) => d.h} group={(d) => d.g} groups={[{ key: 'x', label: 'North' }, { key: 'y', label: 'South' }]} xLabel="Size" yLabel="Price" defaultActive={s.open ? 1 : undefined} onActiveChange={(a: any) => say('scatter', a)} className="max-w-xl" />,
  theme: (s) => <GlassThemeSwitcher onValueChange={(v) => say('theme', v)} disabled={s.disabled} showLabel />,
  themec: (s) => <GlassThemeSwitcher compact onValueChange={(v) => say('theme', v)} disabled={s.disabled} />,
  tabs: (s) => <GlassBrowserTabs aria-label="Files" defaultItems={[{ value: 'n', label: 'Trip notes' }, { value: 'b', label: 'Budget', unsaved: true }, { value: 'p', label: 'Photos' }]} onItemsChange={(i) => say('items', i.map((x) => x.value))} onValueChange={(v) => say('tab', v)} onAdd={() => say('add')} onClose={() => wait(300).then(() => say('asked'))} className="max-w-xl"><GlassBrowserTabsPanel value="n">Notes</GlassBrowserTabsPanel><GlassBrowserTabsPanel value="b">Budget</GlassBrowserTabsPanel></GlassBrowserTabs>,
  signin: (s) => <GlassSignInButtons className="max-w-xs" onSignIn={(v) => (say('signin', v), s.never ? new Promise(() => {}) : wait(400).then(() => { if (s.fail) throw new Error('no') }))} errorLabel={(e: any) => (say('errorLabel'), 'No luck')} last="a" disabled={s.disabled}><GlassSignInButton value="a">Continue with Apple</GlassSignInButton><GlassSignInButton value="g">Continue with Google</GlassSignInButton></GlassSignInButtons>,
  duration: (s) => <GlassDurationPicker aria-label="Time" units={['hours', 'minutes', 'seconds']} defaultValue={5400000} name="t" onValueChange={(v) => say('duration', v)} disabled={s.disabled} />,
  thread: (s) => <GlassCommentThread className="max-w-lg" comments={COM.map((x) => ({ ...x }))} onSend={(t, to) => (say('send', t), wait(400).then(() => { if (s.fail) throw new Error('no') }))} onLike={() => say('like')} onEdit={() => say('edit')} onRemove={() => say('remove')} onLoadMore={() => (say('more'), wait(400))} />,
  mag: (s) => <GlassMagnifier className="aspect-[3/2] w-72" disabled={s.disabled}><img src={PIC(200)} alt="lake" /></GlassMagnifier>,
  magrest: (s) => <GlassMagnifier className="aspect-[3/2] w-72" rest={{ x: 60, y: 40 }} detail={PIC(20, 'b')} disabled={s.disabled}><img src={PIC(200)} alt="lake" /></GlassMagnifier>,
  magcors: (s) => <GlassMagnifier className="aspect-[3/2] w-72" rest={{ x: 60, y: 40 }}><img src="https://cdn.test/x.svg" alt="lake" /></GlassMagnifier>,
  maglive: (s) => <GlassMagnifier className="aspect-[3/2] w-72" live><img src={PIC(120)} alt="lake" /></GlassMagnifier>,
  list: (s) => <GlassVirtualList aria-label="Orders" items={Array.from({ length: 300 }, (_, i) => ({ id: i }))} itemKey={(o) => o.id} onReachEnd={() => (say('reach'), wait(300))} className="h-72 max-w-sm">{(o) => <GlassItem title={`Order ${o.id}`} />}</GlassVirtualList>,
}
/** They stand alone; `put({ names, on, s, hot, strict, n, far })`. */
export function Page() {
  const [q, set] = useState<any>({ names: [], on: true, s: {}, n: 1 }), [, tick] = useState(0)
  w.put = (x: any) => set((o: any) => ({ ...o, ...x }))
  useEffect(() => { if (!q.hot) return; const id = si(() => tick((n) => n + 1), 100); return () => ci(id) }, [q.hot])
  return <div><p tabIndex={0} data-first="">page</p><button type="button" data-press="" onClick={() => say("pressed")}>press</button>{q.far && <div style={{ height: 3000 }} />}{q.on && Array.from({ length: q.n }, (_, i) => q.names.map((n: string) => <div key={n + i} data-k={n} className="mb-6">{KIT[n](q.s, i)}</div>))}{q.tall && <div style={{ height: 3000 }} />}</div>
}
/** In something that goes away and comes back. */
export function Holder() {
  const [q, set] = useState<any>({ names: [], tab: 'a', open: false, s: {} }); w.put = (x: any) => set((o: any) => ({ ...o, ...x }))
  const body = q.names.map((n: string) => <div key={n} data-k={n} className="mb-6">{KIT[n](q.s)}</div>)
  return <div><p tabIndex={0} data-first="">page</p>{q.in === 'tabs' && <GlassTabs options={[{ value: 'a', label: 'One' }, { value: 'b', label: 'Two' }]} value={q.tab} onValueChange={(tab: string) => w.put({ tab })} aria-label="t" />}{q.in === 'tabs' && (q.tab === 'a' ? <div role="tabpanel">{body}</div> : 'Other')}
    {q.in === 'sheet' && <GlassSheet open={q.open} onOpenChange={(open) => w.put({ open })}><GlassSheetContent><GlassSheetTitle>Sheet</GlassSheetTitle>{body}</GlassSheetContent></GlassSheet>}
    {q.in === 'dialog' && <GlassDialog open={q.open} onOpenChange={(open) => w.put({ open })}><GlassDialogContent><GlassDialogTitle>Dialog</GlassDialogTitle><div className="max-h-96 overflow-auto">{body}</div></GlassDialogContent></GlassDialog>}
    <div style={{ height: 2000 }} /></div>
}
