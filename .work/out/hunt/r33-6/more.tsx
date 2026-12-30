import { useEffect, useState, type ReactNode } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetActions, GlassShareSheetCopy, GlassShareSheetAction } from '@/components/liquid-glass/glass-share-sheet'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassCallControls, GlassCallControl, GlassCallAction } from '@/components/liquid-glass/glass-call-controls'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassNotificationCenter, GlassNotificationBell } from '@/components/liquid-glass/glass-notification-center'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'

// ── the probe: what works, what is left ──
const w = window as any
const P = (w.P = { raf: 0, timeouts: 0, calls: [] as string[], on: new Map<string, number>(), stacks: new Map<string, string>(), tm: new Map<number, string>(), iv: new Map<number, string>(), ro: new Set<any>(), log: false, rafs: {} as any })
const where = () => (new Error().stack ?? '').split('\n').slice(3, 7).map((l) => l.trim().replace(/https?:\S+\//, '')).join(' < ')
for (const [n, t] of [['w', window], ['d', document], ['html', document.documentElement], ['body', document.body]] as any) {
  const a = t.addEventListener, r = t.removeEventListener, live = new WeakMap<any, any>()
  const key = (type: string, o: any) => `${n}:${type}:${!!(typeof o === 'object' ? o?.capture : o)}`
  const add = (k: string, d: number) => P.on.set(k, (P.on.get(k) ?? 0) + d)
  t.addEventListener = function (type: string, f: any, o: any) {
    const k = key(type, o); if (f && !live.has(f)) live.set(f, new Set())
    if (f && !live.get(f).has(k) && !o?.signal?.aborted) { live.get(f).add(k); add(k, 1); P.stacks.set(k, where()); o?.signal?.addEventListener('abort', () => { if (live.get(f)?.delete(k)) add(k, -1) }) 
      if (o?.once) { const g = () => { if (live.get(f)?.delete(k)) add(k, -1) }; a.call(this, type, g, o) } }
    return a.call(this, type, f, o)
  }
  t.removeEventListener = function (type: string, f: any, o: any) { if (!f) return r.call(this, type, f, o); const k = key(type, o); if (live.get(f)?.delete(k)) add(k, -1); return r.call(this, type, f, o) }
}
const raf = window.requestAnimationFrame
window.requestAnimationFrame = (f) => { P.raf++; if (P.log) { const s = where(); P.rafs[s] = (P.rafs[s] ?? 0) + 1 } return raf(f) }
const st = window.setTimeout, ct = window.clearTimeout, si = window.setInterval, ci = window.clearInterval
w.setTimeout = (f: any, ms: any, ...a: any[]) => { P.timeouts++; const id = st(() => { P.tm.delete(id); typeof f === 'function' && f(...a) }, ms); P.tm.set(id, `${ms} ${where()}`); return id }
w.clearTimeout = (id: any) => { P.tm.delete(id); P.iv.delete(id); ct(id) }
w.setInterval = (f: any, ms: any, ...a: any[]) => { const id = si(f, ms, ...a); P.iv.set(id, `${ms} ${where()}`); return id }
w.clearInterval = (id: any) => { P.iv.delete(id); P.tm.delete(id); ci(id) }
for (const n of ['ResizeObserver', 'MutationObserver', 'IntersectionObserver']) {
  const C = w[n]
  w[n] = class extends C { kind = n; from = where(); observe(...a: any[]) { P.ro.add(this); return super.observe(...a) } disconnect() { P.ro.delete(this); return super.disconnect() } }
}
w.left = () => ({ on: Object.fromEntries([...P.on].filter(([, v]) => v)), tm: [...P.tm.values()], iv: [...P.iv.values()], ro: [...P.ro].map((o: any) => o.kind + ' ' + o.from), nodes: document.querySelectorAll('*').length, focus: document.activeElement?.tagName, inert: document.querySelectorAll('[inert]').length, overflow: getComputedStyle(document.documentElement).overflow + '/' + getComputedStyle(document.body).overflow, style: document.documentElement.getAttribute('style') + '|' + document.body.getAttribute('style'), scroll: scrollY })

const said = (n: string) => (...a: any[]) => void P.calls.push(n + ' ' + (() => { try { return JSON.stringify(a[0])?.slice(0, 80) } catch { return typeof a[0] } })())
/** One component, that can be taken away, be there twice, and has a parent that draws anew. */
const scene = (make: (f: { n: number; off: boolean }) => ReactNode) => function Scene() {
  const [n, tick] = useState(0), [many, setMany] = useState(1), [far, setFar] = useState(false), [off, setOff] = useState(false)
  useEffect(() => {
    let id = 0
    w.many = setMany; w.far = setFar; w.off = setOff
    w.churn = (ms: number) => { ci(id); if (ms) id = si(() => tick((v) => v + 1), ms) as any }
    return () => ci(id)
  }, [])
  return (
    <div style={{ minHeight: far ? 5000 : 0 }}>
      <button id="before">before</button>
      {far && <div style={{ height: 3000 }} />}
      <div style={{ display: 'grid', gridTemplateColumns: many > 1 ? '1fr 1fr' : '1fr', gap: 24, padding: 24 }}>
        {Array.from({ length: many }, (_, i) => <div key={i} data-copy={i} style={{ minWidth: 0 }}>{make({ n, off })}</div>)}
      </div>
      <button id="after">after</button>
    </div>
  )
}
const T0 = Date.now() - 65_000
const people = () => ['Ana Beridze', 'Kwame Osei', 'Yuki Tanaka', 'Priya Raman', 'Jonas Weber', 'Mina Sato', 'Lena Vogt'].map((name, i) => ({ id: 'p' + i, name, score: 1200 - i * 90, change: i - 3, me: i === 5, onSelect: said('leader') }))
export const leaderboard = scene(() => <GlassLeaderboard aria-label="Week" podium max={5} items={people()} format={{ maximumFractionDigits: 0 }} />)
const org = () => [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'k1', label: 'Kim Lee' }, { value: 'k2', label: 'Omar Haddad' }] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }] }]
export const org_chart = scene(({ off }) => <GlassOrgChart aria-label="House" items={org()} defaultValue="mateo" onValueChange={said('org')} onExpandedChange={said('orgx')} disabled={off} />)
export const storage_meter = scene(() => <GlassStorageMeter label="iPhone" max={128e9} data={[{ label: 'Photos', value: 41.2e9 }, { label: 'Apps', value: 22.8e9 }, { label: 'Music', value: 6.1e9 }]} format={(v) => `${Math.round(v / 1e9)} GB`} />)
export const weather_card = scene(() => <GlassWeatherCard place="Lisbon" temperature={16} condition="cloudy" high={19} low={12} hours={Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${10 + i}:00`, temperature: 14 + i, condition: 'rain' as const, rain: 0.4 }))} days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }, { date: '2026-10-18', condition: 'wind', high: 18, low: 9 }]} />)
export const hold_button = scene(({ off }) => <GlassHoldButton icon={<i>x</i>} pendingLabel="Deleting" successLabel="Deleted" errorLabel="Failed" duration={600} disabled={off} onConfirm={() => { said('confirm')(1); return w.answer?.() }} onConfirmError={said('confirmError')}>Hold to delete</GlassHoldButton>)
const candles = () => Array.from({ length: 24 }, (_, i) => ({ day: `2026-10-${String(i + 1).padStart(2, '0')}`, open: 210 + (i % 5), high: 220 + (i % 3), low: 204 - (i % 4), close: 212 + ((i * 7) % 6) }))
export const candlestick_chart = scene(() => <GlassCandlestickChart aria-label="Coffee" data={candles()} x="day" format={{ style: 'currency', currency: 'USD' }} onActiveChange={said('candle')} />)
export const funnel_chart = scene(() => <GlassFunnelChart aria-label="Visits" data={[{ label: 'Opened', value: 12400 }, { label: 'Picked', value: 5180 }, { label: 'Booked', value: 1240 }]} onActiveChange={said('funnel')} format={{ maximumFractionDigits: 0 }} />)
export const masonry_grid = scene(({ n }) => <GlassMasonryGrid columnWidth={160}>{Array.from({ length: 9 }, (_, i) => <GlassPanel key={i} className="p-3"><div style={{ height: 40 + ((i * 53) % 130) }}>{i}</div></GlassPanel>)}</GlassMasonryGrid>)
export const share_sheet = scene(({ off }) => (
  <GlassShareSheet onOpenChange={(o) => said('open')(o)}>
    <GlassShareSheetTrigger>Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Harbour walk" url="/walks/harbour">
      <GlassShareSheetRow label="People">{['Ana Beridze', 'Kwame Osei', 'Yuki Tanaka', 'Priya', 'Jonas', 'Mina', 'Lena', 'Omar'].map((p) => <GlassShareSheetTarget key={p} label={p} shape="circle" disabled={off} onSelect={() => { said('send')(p); return w.answer?.() }} />)}</GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy onCopied={said('copied')} /><GlassShareSheetAction label="Print" onSelect={() => w.answer?.()} /></GlassShareSheetActions>
    </GlassShareSheetContent>
  </GlassShareSheet>
))
export const like_button = scene(({ off }) => <><GlassLikeButton count={1283} disabled={off} onPressedChange={(p) => { said('like')(p); return w.answer?.() }} onPressError={said('likeError')} /><GlassLikeButton variant="soft" size="sm" count={12} /></>)
export const call_controls = scene(({ off }) => (
  <GlassCallControls startedAt={T0}>
    <GlassCallControl kind="microphone" onPressedChange={said('mic')} level={0.4} shortcut="mod+d" disabled={off} />
    <GlassCallControl kind="camera" onPressedChange={said('cam')} />
    <GlassCallAction kind="leave" onAction={() => { said('leave')(1); return w.answer?.() }} onActionError={said('leaveError')} />
  </GlassCallControls>
))
export const tilt_card = scene(() => <GlassTiltCard className="w-64 p-5"><GlassTiltLayer depth={40}>Up</GlassTiltLayer><p>Words</p></GlassTiltCard>)
const news = () => [{ id: '1', group: 'Mail', title: 'Inès', description: 'Signed.', time: T0 }, { id: '2', group: 'Mail', title: 'Kwame', description: 'Hello', time: T0 }, { id: '3', group: 'Mail', title: 'Yuki', time: T0 }, { id: '4', group: 'Mail', title: 'Lena', time: T0 }, { id: '5', group: 'Calendar', title: 'Review', type: 'info' as const, time: T0, onSelect: said('news') }]
export const notification_center = scene(() => <><GlassNotificationBell defaultItems={news()} onItemsChange={said('bell')} onOpenChange={(o) => said('bellopen')(o)} /><GlassNotificationCenter defaultItems={news()} onItemsChange={said('items')} /></>)
/** The page keeps them, and hands on a list made anew each time. */
export const notification_held = scene(() => { const [all, set] = useState(news); return <GlassNotificationCenter items={all.map((x) => ({ ...x }))} onItemsChange={(next) => { said('items')(next.length); set([...next] as any) }} /> })
export const month_picker = scene(({ off }) => <form><GlassMonthPicker aria-label="Month" name="m" defaultValue="2026-10" onValueChange={said('month')} onOpenChange={said('monthopen')} disabled={off} /></form>)
export function Race() {
  const [v, setV] = useState(0), [n, t] = useState(0), [on, setOn] = useState(true)
  useEffect(() => { const id = si(() => t((x) => x + 1), 100); Object.assign(w, { setV, setOn }); return () => ci(id) }, [])
  return on ? <div style={{ padding: 20, display: 'grid', gap: 20, width: 420 }}><GlassLeaderboard data-n={n} items={people().map((x, i) => ({ ...x, score: v ? i * 100 : x.score }))} /><GlassStorageMeter label="Disk" max={100} format={(x) => `${x}`} data={[{ label: 'A', value: v ? 70 : 20 }, ...(v ? [] : [{ label: 'B', value: 10 }])]} /></div> : null
}
export function Failing() {
  const [busy, setBusy] = useState(false)
  return <div style={{ padding: 20, display: 'grid', gap: 20, justifyItems: 'start' }}>
    <GlassHoldButton data-k="throws" duration={300} errorLabel="Failed" onConfirm={() => { throw new Error('x') }}>Hold one</GlassHoldButton>
    <GlassHoldButton data-k="rejects" duration={300} errorLabel="Failed" onConfirm={async () => { throw new Error('x') }}>Hold two</GlassHoldButton>
    <GlassHoldButton data-k="soon" duration={300} errorLabel="Failed" onConfirm={() => new Promise((_, n) => setTimeout(n, 60))}>Hold three</GlassHoldButton>
    <GlassHoldButton data-k="page" duration={300} errorLabel="Failed" disabled={busy} onConfirm={async () => { setBusy(true); await new Promise((y) => setTimeout(y, 200)); setBusy(false); throw new Error('x') }}>Hold four</GlassHoldButton>
    <GlassHoldButton data-k="again" duration={300} resetAfter={300} successLabel="Done" onConfirm={() => {}}>Hold five</GlassHoldButton>
  </div>
}
export function Wall() {
  const [n, set] = useState(6)
  useEffect(() => { w.add = () => set((x) => x + 3) }, [])
  return <div style={{ padding: 20 }}><button id="add" onClick={() => set(n + 1)}>Post</button><GlassMasonryGrid columnWidth={200}>{Array.from({ length: n }, (_, i) => n - 1 - i).map((i) => <button key={i} data-i={i} style={{ height: 50 + ((i * 53) % 130) }}>{i}</button>)}</GlassMasonryGrid></div>
}
