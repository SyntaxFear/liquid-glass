import { lazy, startTransition, Suspense, use, useDeferredValue, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = (typeof window === 'undefined' ? {} : window) as any
const q = new URLSearchParams(typeof location === 'undefined' ? '' : location.search)
const how = q.get('how') ?? 'now'
const say = (x: unknown) => void (w.said ??= []).push(x)
/** The page keeps the value, and answers in its own way. */
function useLate<T>(first: T): [T, (v: T | ((was: T) => T)) => void] {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  const put = (next: any) => how === 'frame' ? void requestAnimationFrame(() => set(next)) : how === 'late' ? void setTimeout(() => set(next), 150) : how === 'transition' ? startTransition(() => set(next)) : set(next)
  return [how === 'deferred' ? d : v, put]
}
/** Suspended again and again: w.wait() and w.come(). `gone`: w.leave(false). */
const never = { p: null as any, r: () => {} }
function Gate({ on, children }: { on: Promise<void> | null; children: ReactNode }) { if (on) use(on); return children }
export function Shell({ children }: { children: ReactNode }) {
  const [on, set] = useState<Promise<void> | null>(null), [there, leave] = useState(true)
  w.wait = () => { never.p = new Promise<void>((r) => (never.r = r)); set(never.p) }; w.come = () => never.r(); w.leave = leave
  return <Suspense fallback={<p data-waits="">Loading</p>}>{there && <Gate on={on}>{children}</Gate>}</Suspense>
}
const S = (C: () => ReactNode) => { const L = lazy(() => new Promise<any>((r) => setTimeout(() => r({ default: C }), 120))); return () => <Shell><L /></Shell> }

const D = ['2026-10-19', '2026-10-20', '2026-10-21', '2026-10-23', '2026-11-03']
const SLOTS = D.flatMap((d, n) => Array.from({ length: 22 }, (_, i) => ({ value: `${d}T${String(8 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`, disabled: (i + n) % 5 === 4 })))
export const Booking = S(() => { const [v, set] = useLate<string | null>(null); w.v = v; const [slots, ss] = useState(SLOTS); w.slots = ss; w.SLOTS = SLOTS; const [loading, sl] = useState(false); w.loading = sl
  return <form><GlassField name="t"><GlassFieldLabel>Visit</GlassFieldLabel><GlassBookingSlots today="2026-10-16" slots={slots} loading={loading} onMonthChange={(m) => say(m)} value={v} onValueChange={(n) => { say(n); set(n) }} hourCycle="h23" /></GlassField></form> })
export const BookingOwn = S(() => <div><GlassBookingSlots today="2026-10-16" slots={SLOTS} onValueChange={say} hourCycle="h23" /><div className="h-[900px]" /></div>)

export const Coupon = S(() => { const [on, set] = useLate(false); const [code, sc] = useState('HELLO20'); w.code = sc; w.v = on
  return <div className="flex flex-col gap-4 max-w-md"><GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code={code} expires="2099-01-31" applied={on} onAppliedChange={(x) => { say(x); set(x) }} onApply={(c) => { say(c); return new Promise((r) => setTimeout(() => r(w.answer ?? true), 500)) }} />
    <GlassCoupon variant="glass" offer="Free delivery" title="Autumn" code="LEAVES" onApply={(c) => { say(c); return new Promise((r) => setTimeout(() => r(w.answer ?? true), 500)) }} /></div> })

const sec = (seconds: number, mark = 0) => { const size = Math.round(seconds * 8000); const four = (n: number) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >> 24]; const b = [82, 73, 70, 70, ...four(36 + size), 87, 65, 86, 69, 102, 109, 116, 32, ...four(16), 1, 0, 1, 0, ...four(8000), ...four(8000), 1, 0, 8, 0, 100, 97, 116, 97, ...four(size), ...Array(size).fill(128)]; b[44] = 128 + mark; let s = ''; for (const c of b) s += String.fromCharCode(c); return `data:audio/wav;base64,${btoa(s)}` }
const song = (id: string, s = 20, i = 0) => ({ id, title: `Song ${id}`, artist: 'Loma & Co', src: sec(s, i), duration: s, peaks: [0.2, 0.8, 0.5, 1, 0.3], cover: <svg viewBox="0 0 8 8"><path d="M0 0h8v8H0z" fill="#24304f" /></svg> })
const LONG = typeof window === 'undefined' ? [] : ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id, i) => song(id, 20, i)), SHORT = typeof window === 'undefined' ? [] : ['a', 'b', 'c'].map((id, i) => song(id, 0.7, i))
export const Playlist = S(() => { const [at, set] = useLate<string | null>('a'); const [t, st] = useState(q.get('short') ? SHORT : LONG); w.tracks = (f: any) => st(f); w.LONG = LONG; w.v = at; w.song = set
  const [sh, ssh] = useLate(false); const [re, sre] = useLate<'off' | 'all' | 'one'>('off'); w.sh = sh; w.re = re
  return <GlassPlaylist tracks={t} value={at} onValueChange={(x) => { say(x); set(x) }} shuffle={sh} onShuffleChange={ssh} repeat={re} onRepeatChange={sre} trackActions={({ id }) => [{ label: 'Remove', icon: <Glyph name="trash" />, tone: 'red', onSelect: () => st((a) => a.filter((o) => o.id !== id)) }]} /> })
/** The files come a second after the names. */
export const PlaylistFiles = S(() => { const [f, sf] = useState(false); useEffect(() => { const t = setTimeout(() => sf(true), 1200); return () => clearTimeout(t) }, []); return <GlassPlaylist tracks={LONG.map((x) => ({ ...x, src: f ? x.src : '' }))} onValueChange={say} /> })

const H = [120, 80, 200, 90, 160, 60, 140, 110, 75, 180, 95, 130]
function Pic({ i }: { i: number }) { const [h, set] = useState(0); useEffect(() => { const t = setTimeout(() => set(H[i % 12]), 300 + ((i * 7) % 5) * 180); return () => clearTimeout(t) }, [i]); return <div style={{ height: h || undefined }}>{h ? '' : 'Loading'}</div> }
export const Masonry = S(() => { const [n, set] = useLate(12); const [f, sf] = useState(false); w.n = set; w.filter = sf; const ids = Array.from({ length: n }, (_, i) => i).filter((i) => !f || i % 2)
  return <GlassMasonryGrid className="gap-3">{ids.map((i) => <GlassPanel key={i} className="p-3" data-i={i}><button onClick={(e) => { const s = e.currentTarget.parentElement!.style; s.paddingBottom = s.paddingBottom ? '' : '90px' }}>T{i}</button><Pic i={i} /></GlassPanel>)}</GlassMasonryGrid> })

export const Eq = S(() => { const [v, set] = useLate([0, 0, 0, 0, 0, 0]); w.v = v; const [o, so] = useState<any>({}); w.set = so; w.put = set
  return <form onChange={(e) => say('form')}><GlassEqualizer aria-label="Tone" name="eq" value={v} onValueChange={(x) => { w.n = (w.n ?? 0) + 1; set(x) }} onValueCommit={(x) => say(x.join())} {...o} /></form> })

export const Header = S(() => { const [t, st] = useState('Svaneti'); w.title = st; const [k, sk] = useState(false); w.kids = sk; const [n, sn] = useState(30); w.rows = sn
  return <div className="px-4 pt-2"><GlassPageHeader title={t} description="Six days on foot, from Mestia to Ushguli." back={<GlassPageHeaderBack href="#x">Trips</GlassPageHeaderBack>} actions={<GlassSoftButton size="lg">Book</GlassSoftButton>}>{k && <div className="flex gap-2"><GlassSoftButton>Spring</GlassSoftButton><GlassSoftButton>Autumn</GlassSoftButton></div>}</GlassPageHeader>{Array.from({ length: n }, (_, i) => <p key={i} className="mb-3 h-20 rounded-2xl p-4 text-white" style={{ background: ['#0f766e', '#0a5fd6', '#b45309', '#be123c'][i % 4] }}>Day {i}</p>)}</div> })

const C = [{ timeZone: 'America/New_York' }, { timeZone: 'Europe/Lisbon' }, { timeZone: 'Asia/Kolkata', name: 'Mumbai' }, { timeZone: 'Asia/Tokyo' }]
export const World = S(() => { const [c, set] = useLate(C); const [o, so] = useState<any>({}); w.set = so; w.cities = set; w.v = c.map((x) => x.timeZone)
  return <GlassWorldClock aria-label="Offices" cities={c} seconds onRemove={(g) => { say(g.timeZone); set((a) => a.filter((x) => x.timeZone !== g.timeZone)) }} className="w-96" {...o} /> })

const FOUND = ['Rustaveli Ave 1', 'Rustaveli Ave 12', 'Rustaveli St 4', 'Rue de Rivoli 5', 'Regent Street 9']
export const Address = S(() => { const [v, set] = useLate<any>({ country: 'GE', line1: '', line2: '', city: '', region: '', postalCode: '' }); w.v = v; const [c, sc] = useState<string[] | undefined>(); w.countries = sc
  return <form><GlassAddressInput legend="Send to" name="a" countries={c} value={v} onValueChange={(x) => { say(x.line1); set(x) }} loadOptions={async (t: string, s: AbortSignal) => { w.asks = (w.asks ?? 0) + 1; const slow = t.length % 2 ? 700 : 150; await new Promise((r) => setTimeout(r, slow)); return FOUND.filter((x) => x.toLowerCase().includes(t.toLowerCase())).map((x) => ({ value: x, label: x, address: async () => { await new Promise((r) => setTimeout(r, 700)); return { line1: x, city: 'Tbilisi', postalCode: '0108' } } })) }} /></form> })

const now = Date.now()
const L: any[] = [{ id: 'a', author: 'Ana Beridze', time: now - 5 * 36e5, body: 'The bridge at Zemo is closed until May. The bus goes round by the lake. '.repeat(4), likes: 12 }, { id: 'b', parentId: 'a', author: 'Kwame Mensah', time: now - 4 * 36e5, body: 'How much longer?' }, { id: 'd', parentId: 'a', author: 'Mina Sato', time: now - 2 * 36e5, body: 'Breakfast.', mine: true }, { id: 'e', author: 'Tomás Oliveira', time: now - 26 * 36e5, body: 'Bicycles?' }]
export const Comments = S(() => { const [l, set] = useLate(L); w.list = set; w.v = l
  return <GlassCommentThread aria-label="Comments" className="max-w-120" lines={2} labels={{ readMore: 'Mehr', readLess: 'Weniger' }} avatar={<GlassAvatar name="Mina Sato" aria-hidden />} comments={toCommentTree(l)}
    onSend={async (body, to) => { say(`send ${body}`); await new Promise((r) => setTimeout(r, 400)); if (w.fail) throw 0; const m = { id: `n${Math.random()}`, parentId: to?.id, author: 'Mina Sato', time: Date.now(), body, mine: true }; set((a) => (to ? [...a, m] : [m, ...a])) }}
    onLike={({ id, likes = 0 }, liked) => { say(`like ${id} ${liked}`); set((a) => a.map((o) => (o.id === id ? { ...o, liked, likes: likes + (liked ? 1 : -1) } : o))) }}
    onEdit={({ id }, body) => set((a) => a.map((o) => (o.id === id ? { ...o, body, edited: true } : o)))} onRemove={({ id }) => set((a) => (a.some((o) => o.parentId === id) ? a.map((o) => (o.id === id ? { ...o, removed: true } : o)) : a.filter((o) => o.id !== id)))} onLoadMore={() => new Promise<void>((r) => setTimeout(() => { set((a) => [...a, { id: `old${a.length}`, author: 'Old One', time: now - 90 * 36e5, body: 'older' }]); r() }, 500))} /> })

export const Keys = S(() => { const [v, set] = useLate(''); w.v = v; const [l, sl] = useState<any>('qwerty'); w.layout = sl; const [size, ss] = useState<any>('md'); w.size = ss
  return <div className="grid max-w-160 gap-4"><GlassField><GlassFieldLabel>Message</GlassFieldLabel><GlassTextarea rows={2} value={v} onValueChange={set} className="w-full" /></GlassField><GlassInput aria-label="Mail" defaultValue="" className="w-full" /><GlassVirtualKeyboard listen layout={l} size={size} className="w-full" /></div> })
export const Pad = S(() => { const [v, set] = useLate(''); w.v = v; const [t, st] = useState<any>({}); w.set = st
  return <form onSubmit={(e) => { e.preventDefault(); say('sent ' + new FormData(e.currentTarget).get('n')) }}><GlassNumberKeypad name="n" value={v} onValueChange={set} maxLength={6} onComplete={(x) => say(x)} {...t} /><button>go</button></form> })

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], hours = Array.from({ length: 14 }, (_, i) => `${i + 9}:00`)
const G = days.map((_, d) => hours.map((_, i) => (d === 0 ? null : (d * 13 + i * 7) % 90)))
export const Heat = S(() => { const [data, sd] = useState<any>(q.get('late') ? [] : G); w.data = sd; w.G = G; const [a, set] = useLate<any>(null); w.v = a; const [m, sm] = useState<any>([]); w.days = sm
  return <div className="flex max-w-2xl flex-col gap-8"><GlassHeatmap aria-label="Guests" rows={days} columns={hours} data={data} active={a} onActiveChange={(x) => { say(x); set(x) }} /><GlassHeatmapDays aria-label="Days" data={m} onActiveChange={(x) => say(x)} /></div> })
export const Gauge = S(() => { const [v, set] = useLate<number | null>(q.get('late') ? null : 12); w.put = set; w.v = v; const [o, so] = useState<any>({}); w.set = so
  return <div className="flex gap-6"><GlassGauge size="lg" label="Processor" value={v} format={(x) => `${x}%`} showRange zones={[{ from: 0, label: 'Normal', tone: 'green' }, { from: 60, label: 'Busy', tone: 'orange' }, { from: 85, label: 'Too much', tone: 'red' }]} {...o} /><GlassGauge size="md" label="Other" value={v} target={50} {...o} /></div> })
