import { lazy, startTransition, Suspense, use, useDeferredValue, useEffect, useRef, useState, type ReactNode } from 'react'
const w = window as any
const Q = new URLSearchParams(location.search)
const mode = Q.get('mode') ?? 'now'
const log = (name: string, v: unknown) => void (w[name] ??= []).push(v)
/** Work of the page that takes a while with each value. */
const Heavy = ({ of }: { of: unknown }) => { const ms = +(Q.get('heavy') ?? 0); const t = performance.now(); while (performance.now() - t < ms); return <i hidden data-heavy="">{JSON.stringify(of) ?? ''}</i> }
/** A value of the page's that is answered in the way of `mode`. */
function useLate<T>(first: T, name = 'said'): [T, (v: T) => void] {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  w['set_' + name] = set
  const put = (next: T) => { log(name, next); if (mode === 'frame') requestAnimationFrame(() => set(next)); else if (mode === 'trans') startTransition(() => set(next)); else if (/^late/.test(mode)) setTimeout(() => set(next), +mode.slice(4)); else set(next) }
  w['now_' + name] = mode === 'defer' ? d : v
  return [mode === 'defer' ? d : v, put]
}
const wait = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(() => r(v), ms))
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCookieConsent, useCookieConsent, type GlassCookieChoice } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

export const Calc = () => { const [v, set] = useLate<number | null>(0); return <div><GlassCalculator value={v} onValueChange={set} onResult={(n, s) => log('res', [n, s])} /><p id="v">{String(v)}</p><Heavy of={v} /></div> }
export const CalcOwn = () => <GlassCalculator onValueChange={(n) => log('said', n)} onResult={(n, s) => log('res', [n, s])} />
const cats = [{ id: 'need', label: 'Needed', required: true }, { id: 'stats', label: 'Statistics', description: 'Counts' }, { id: 'ads', label: 'Ads' }]
const Foot = () => { const { choice, ask, forget } = useCookieConsent(); return <footer><button onClick={ask}>Cookies</button><button onClick={forget}>Forget</button><p id="c">{JSON.stringify(choice)}</p></footer> }
export const Cookie = () => { const [on, set] = useState(true); w.show = set; return <div><h1>Page</h1><input />{on && <GlassCookieConsent categories={cats} onConsent={(c) => log('said', c)} />}<Foot /><Heavy of={0} /></div> }
export const CookieOwn = () => { const [c, set] = useLate<GlassCookieChoice | null>(null); return <div><input /><GlassCookieConsent categories={cats} choice={c} onConsent={set} /><p id="c">{JSON.stringify(c)}</p></div> }
const A = ({ c }: { c: string }) => <span style={{ background: c }} className="block size-full" />
export const Dock = () => {
  const [n, set] = useState(5), [on, show] = useState(true); w.n = set; w.show = show
  const [open, so] = useLate<string>('')
  return <div className="p-10 pt-32" style={{ background: 'linear-gradient(90deg,#0a84ff,#0a84ff 50%,#ff9f0a 50%)' }}><div className="flex justify-center">{on && <GlassDock aria-label="Apps">{Array.from({ length: n }, (_, i) => <GlassDockItem key={i} label={`App ${i}`} running={open === `${i}`} badge={i === 1 ? n : 0} onSelect={() => { so(String(i)); return i === 2 ? wait(900, 0) : undefined }}><A c={['#30d158', '#ff375f', '#5e5ce6', '#ffd60a', '#64d2ff'][i % 5]!} /></GlassDockItem>)}<GlassDockSeparator /><GlassDockItem label="Bin" icon={<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z" /></svg>} /></GlassDock>}</div><Heavy of={open} /></div>
}
const tile = (id: string) => (data[id] ??= wait(id === 'a' ? 1500 : 500, 'Tile ' + id)); const data: Record<string, Promise<string>> = {}
const T = ({ id, ...r }: { id: string; across?: 1 | 2; down?: 1 | 2 }) => <GlassBentoTile {...r} title={use(tile(id))} description="words" media={id === 'b' ? <img alt="" src={'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="tomato"/></svg>')} /> : undefined} />
export const Bento = () => { const [n, set] = useState(4), [v, sv] = useState<2 | 3 | 4>(4); w.n = set; w.cols = sv; return <GlassBentoGrid columns={v} variant={(Q.get('v') as any) ?? 'plain'}>{['a', 'b', 'c', 'd', 'e', 'f', 'g'].slice(0, n).map((id, i) => <Suspense key={id} fallback={<GlassBentoTile across={i % 3 ? 1 : 2} title="…" />}><T id={id} across={i % 3 ? 1 : 2} down={i === 1 ? 2 : 1} /></Suspense>)}</GlassBentoGrid> }
export const XY = () => { const [v, set] = useLate({ x: 50, y: 50 }); const [off, so] = useState(false); w.off = so; return <form><GlassXYPad value={v} disabled={off} x={{ label: 'X', name: 'px' }} y={{ label: 'Y', name: 'py' }} defaultValue={{ x: 50, y: 50 }} onValueChange={set} onValueCommit={(c) => log('commit', c)} /><Heavy of={v} /></form> }
type Tab = { value: string; label: string; unsaved?: boolean }
export const Tabs = () => {
  const [items, set] = useLate<Tab[]>(['one', 'two', 'three', 'four', 'five'].map((x) => ({ value: x, label: x })), 'items'); const [v, sv] = useLate<string | null>('one', 'val'); const n = useRef(0)
  const own = Q.has('own')
  return <div><GlassBrowserTabs aria-label="Files" items={items} onItemsChange={set} {...(own ? {} : { value: v })} onValueChange={sv} onAdd={() => { const id = `new${++n.current}`; log('add', id); if (Q.has('fetch')) void wait(400, 0).then(() => { w.set_items((l: Tab[]) => [...l, { value: id, label: id }]); if (!own) sv(id) }); else { set([...items, { value: id, label: id }]); if (!own) sv(id) } }} onClose={() => (Q.has('ask') ? wait(250, true) : undefined)}>{items.map((i) => <GlassBrowserTabsPanel key={i.value} value={i.value}>Panel {i.label}<Heavy of={i} /></GlassBrowserTabsPanel>)}</GlassBrowserTabs></div>
}
const big = (n: number) => ({ list: Array.from({ length: n }, (_, i) => ({ id: i, name: 'n' + i, deep: { a: i, b: [i] } })), more: { x: { y: 1 } }, user: { name: 'Ada', tags: ['a', 'b'] }, last: { z: 1 } })
export const Json = () => { const [d, set] = useState<any>(null); w.data = (n: number) => set(big(n)); const [x, sx] = useLate<string[]>([]); return <div><GlassJsonViewer data={d ?? {}} title="Answer" search="Search" className="w-96" {...(Q.has('own') ? {} : { expanded: x, onExpandedChange: sx })} /><Heavy of={x} /></div> }
const flat = (i: number, c = 200) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="rgb(${i * 10},100,${c})"/></svg>`)}`
const D = Array.from({ length: 12 }, (_, i) => flat(i))
export const View = () => { const [v, set] = useLate(0); const [im, si] = useState(D); w.images = (n: number) => si(D.slice(0, n)); const [on, show] = useState(true); w.show = show; return <div>{on && <GlassViewer360 alt="Thing" images={im} className="w-60" {...(Q.has('own') ? { onValueChange: (n: number) => log('said', n) } : { value: v, onValueChange: set })} onValueCommit={(c) => log('commit', c)} />}<Heavy of={v} /></div> }
