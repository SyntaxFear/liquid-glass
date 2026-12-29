import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassTreeTable, type GlassTreeTableColumn } from '@/components/liquid-glass/glass-tree-table'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassDock, GlassDockItem } from '@/components/liquid-glass/glass-dock'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassForm, GlassFormSubmit, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
/** Pages of a site: searched, renamed in place, the ticked ones deleted; the server's list is asked for again every second. */
type Pg = { id: string; name: string; views: number; children?: Pg[] }
const pages = (): Pg[] => [{ id: 'home', name: 'Home', views: 900 }, { id: 'docs', name: 'Docs', views: 400, children: [{ id: 'start', name: 'Start', views: 220 }, { id: 'api', name: 'API', views: 180, children: [{ id: 'auth', name: 'Auth', views: 90 }, { id: 'rate', name: 'Rate limits', views: 90 }] }] }, { id: 'blog', name: 'Blog', views: 70, children: [] }]
export function Cms() {
  const [data, set] = useState(pages), [q, setQ] = useState(''), [on, setOn] = useState<string[]>([]), [open, setOpen] = useState<string[]>(['docs'])
  useEffect(() => { const t = setInterval(() => set((d) => structuredClone(d)), 1000); return () => clearInterval(t) }, [])
  const edit = (l: Pg[], f: (p: Pg) => Pg | null): Pg[] => l.flatMap((p) => { const n = f(p); return n ? [{ ...n, children: n.children && edit(n.children, f) }] : [] })
  const columns = useMemo<GlassTreeTableColumn<Pg>[]>(() => [{ accessor: 'name', header: 'Page', cell: (p) => (p.id === 'start' ? <a href="#start">{p.name}</a> : p.name) }, { accessor: 'views', header: 'Views', align: 'end' }, { id: 'title', header: 'Title', width: 160, cell: (p) => <GlassInput size="sm" aria-label={'Title of ' + p.id} defaultValue={p.name} onBlur={(e) => set((d) => edit(d, (x) => (x.id === p.id ? { ...x, name: (e.target as HTMLInputElement).value } : x)))} /> }], [])
  const has = (p: Pg): boolean => p.name.toLowerCase().includes(q.toLowerCase()) || !!p.children?.some(has)
  const rows = useMemo(() => (q ? edit(data, (p) => (has(p) ? p : null)) : data), [data, q])
  return <main className="flex max-w-2xl flex-col gap-3 p-4"><div className="flex gap-2"><GlassInput aria-label="Find" value={q} onValueChange={(v) => { setQ(v); if (v) setOpen(['docs', 'api']) }} /><GlassButton disabled={!on.length} onClick={() => { set((d) => edit(d, (p) => (on.includes(p.id) ? null : p))); setOn([]) }}>Delete {on.length || ''}</GlassButton></div>
    <GlassTreeTable aria-label="Pages" columns={columns} data={rows} selectable selected={on} onSelectedChange={setOn} expanded={open} onExpandedChange={setOpen} empty="No pages" /><p data-on="">{on.join(',')}</p></main>
}
/** A share, whose last candle grows as trades come; a range is fetched. */
const mk = (n: number, per: number) => Array.from({ length: n }, (_, i) => ({ t: new Date(Date.UTC(2026, 11, 28, 9) - (n - 1 - i) * per * 6e4).toISOString(), open: 100 + 5 * Math.sin(i / 4), close: 100 + 5 * Math.sin((i + 1) / 4), high: 107, low: 93 }))
export function Share() {
  const [range, setRange] = useState('5'), [rows, set] = useState<ReturnType<typeof mk>>([]), [live, setLive] = useState(true), [at, setAt] = useState('')
  useEffect(() => { let on = true; set([]); void wait(400).then(() => on && set(mk(range === '5' ? 60 : 24, +range))); return () => { on = false } }, [range])
  useEffect(() => { if (!live) return; let k = 0; const t = setInterval(() => { k++; set((r) => { if (!r.length) return r; const l = r[r.length - 1]; const c = Math.round((100 + 6 * Math.sin(k)) * 100) / 100; const n = { ...l, close: c, high: Math.max(l.high, c), low: Math.min(l.low, c) }; return k % 6 ? [...r.slice(0, -1), n] : [...r.slice(1), { t: new Date(+new Date(l.t) + +range * 6e4).toISOString(), open: c, close: c, high: c, low: c }] }) }, 250); return () => clearInterval(t) }, [live, range])
  return <main className="flex max-w-3xl flex-col gap-3 p-4"><GlassTabs aria-label="Range" value={range} onValueChange={setRange} options={[{ value: '5', label: '5 min' }, { value: '60', label: 'Hour' }]} /><GlassButton onClick={() => setLive(!live)}>{live ? 'Pause' : 'Live'}</GlassButton>
    <GlassCandlestickChart aria-label="ACME" data={rows} x="t" xLabel="Time" empty="Loading" xFormat={(v: any) => new Date(v).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} onActiveChange={(i: any) => setAt(String(i))} /><p data-at="">{at}</p></main>
}
/** A desktop: apps from a server, opened as pages of a router, one pinned and one taken away while it runs. */
export function Desk() {
  const [apps, setApps] = useState(['Files', 'Mail', 'Music', 'Maps']), [run, setRun] = useState<string[]>(['Files']), [path, go] = useState('Files'), [news, setNews] = useState(0)
  useEffect(() => { const t = setInterval(() => setNews((n) => n + 1), 700); return () => clearInterval(t) }, [])
  return <main className="p-4"><h1 data-path="">{path}</h1><GlassButton onClick={() => setApps((a) => (a.includes('Chat') ? a.filter((x) => x !== 'Chat') : [...a, 'Chat']))}>Pin</GlassButton>
    <div className="fixed inset-x-0 bottom-3 flex justify-center px-3"><GlassDock aria-label="Apps">{apps.map((a) => a === 'Maps' ? <GlassDockItem key={a} label={a} asChild icon={<b>M</b>} running={path === a}><a href="#maps" onClick={() => go('Maps')} /></GlassDockItem> : <GlassDockItem key={a} label={a} icon={<b>{a[0]}</b>} badge={a === 'Mail' ? news : null} running={run.includes(a)} onSelect={async () => { if (!run.includes(a)) await wait(900); if (a === 'Music' && !run.includes('try')) { setRun((r) => [...r, 'try']); throw new Error('no sound card') } setRun((r) => [...new Set([...r, a])]); go(a) }} />)}</GlassDock></div></main>
}
/** Comments whose ids the server gives; sorted, and asked for again after every change. */
let CS: any[] = Array.from({ length: 6 }, (_, i) => ({ id: 's' + i, author: ['Ana', 'Kwame', 'Mina'][i % 3], body: 'Comment ' + i, time: Date.UTC(2026, 11, 28, 8 + i), likes: i, mine: i % 3 === 2, parentId: i === 3 ? 's0' : undefined }))
export function Talk() {
  const [list, set] = useState<any[]>([]), [sort, setSort] = useState('new'), [down, setDown] = useState(false)
  const load = async () => { await wait(200); set(structuredClone(CS)) }
  useEffect(() => { void load(); const t = setInterval(load, 1500); return () => clearInterval(t) }, [])
  const tree = toCommentTree([...list].sort((a, b) => (sort === 'new' ? b.time - a.time : b.likes - a.likes)))
  return <main className="max-w-lg p-4"><GlassTabs aria-label="Sort" value={sort} onValueChange={setSort} options={[{ value: 'new', label: 'Newest' }, { value: 'top', label: 'Top' }]} /><GlassButton onClick={() => setDown(!down)}>{down ? 'Offline' : 'Online'}</GlassButton>
    <GlassCommentThread aria-label="Talk" comments={tree} onSend={async (body, to) => { await wait(400); if (down) throw new Error('offline'); CS = [...CS, { id: 'n' + CS.length, parentId: to?.id, author: 'Mina', body, time: Date.now(), mine: true, likes: 0 }]; await load() }} onLike={async (c, liked) => { await wait(150); CS = CS.map((x) => (x.id === c.id ? { ...x, liked, likes: x.likes + (liked ? 1 : -1) } : x)); await load() }} onEdit={async (c, body) => { await wait(300); CS = CS.map((x) => (x.id === c.id ? { ...x, body, edited: true } : x)); await load() }} onRemove={async (c) => { CS = CS.filter((x) => x.id !== c.id); await load() }} /></main>
}
/** Checkout: a saved card or another one; the server says no the first time. */
export function Pay() {
  const [way, setWay] = useState('saved'), [log, setLog] = useState(''), tries = useRef(0)
  return <main className="max-w-sm p-4"><GlassForm onSubmit={async (v: any) => { await wait(400); setLog(JSON.stringify(v)); if (way === 'new' && !tries.current++) throw new Error('declined') }}>
    <GlassTabs aria-label="Card" value={way} onValueChange={setWay} options={[{ value: 'saved', label: 'Visa ending 4242' }, { value: 'new', label: 'Another card' }]} />
    {way === 'new' && <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput name="card" required className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField>}
    <GlassFormMessage sent="Paid" error="The bank said no. Try again." /><GlassFormSubmit>Pay</GlassFormSubmit></GlassForm><p data-log="">{log}</p></main>
}
/** News by a socket, read on every device; the bell and the page show the same. */
export function Inbox() {
  const [items, set] = useState<any[]>([{ id: '1', group: 'Mail', title: 'One', time: '2026-12-28T10:00:00Z' }, { id: '2', group: 'Mail', title: 'Two', time: '2026-12-28T09:00:00Z' }])
  const n = useRef(2), [on, setOn] = useState(false)
  useEffect(() => { if (!on) return; const t = setInterval(() => { n.current++; set((l) => [{ id: String(n.current), group: n.current % 2 ? 'Mail' : 'Build', title: 'News ' + n.current, time: Date.now(), href: '#n' + n.current }, ...l]) }, 600); return () => clearInterval(t) }, [on])
  return <main className="p-4"><header className="flex justify-between"><GlassButton onClick={() => setOn(!on)}>{on ? 'Stop' : 'Listen'}</GlassButton><GlassNotificationBell items={items} onItemsChange={(l) => set([...l])} /></header><GlassNotificationCenter className="mt-4" items={items} onItemsChange={(l) => set([...l])} /><p data-n="">{items.length}/{items.filter((i) => !i.read).length}</p></main>
}
/** Notes on a wall: written, changed in place, dragged to another colour, thrown away. */
export function Wall() {
  const [notes, set] = useState([1, 2, 3, 4, 5, 6].map((i) => ({ id: i, text: 'Note ' + i + ' '.repeat(1) + 'word '.repeat(i * 4) })))
  return <main className="p-4"><GlassButton onClick={() => set((n) => [{ id: Date.now(), text: 'New' }, ...n])}>Add</GlassButton><GlassMasonryGrid className="mt-3" columnWidth={160}>{notes.map((n) => <GlassPanel key={n.id} className="p-3" data-note=""><textarea aria-label={'N' + n.id} className="field-sizing-content w-full resize-none bg-transparent" value={n.text} onChange={(e) => set((l) => l.map((x) => (x.id === n.id ? { ...x, text: e.target.value } : x)))} /><button onClick={() => set((l) => l.filter((x) => x.id !== n.id))}>Throw away</button></GlassPanel>)}</GlassMasonryGrid></main>
}
/** A profile: loaded, changed, saved, put back. */
export function Profile() {
  const [got, setGot] = useState<any>(null), [log, setLog] = useState('')
  useEffect(() => { void wait(500).then(() => setGot({ zone: 'Asia/Kolkata' })) }, [])
  const [zone, setZone] = useState<string | null>(null)
  useEffect(() => { if (got) setZone(got.zone) }, [got])
  return <main className="max-w-xs p-4"><form onSubmit={(e) => { e.preventDefault(); setLog(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))); setGot({ zone }) }}><GlassField name="tz"><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker value={zone} onValueChange={setZone} required className="w-full" /></GlassField><GlassButton type="submit">Save</GlassButton><GlassButton onClick={() => setZone(got.zone)}>Put back</GlassButton></form><p data-log="">{log}</p><p data-z="">{String(zone)}</p></main>
}
/** Weather of places one has saved; each comes by itself, one fails and is asked again; °F by a switch. */
export function Weather() {
  const [f, setF] = useState(false), [w, set] = useState<Record<string, any>>({}), n = useRef(0)
  const get = async (p: string, ms: number) => { await wait(ms); if (p === 'Oslo' && n.current++ < 2) return set((x) => ({ ...x, [p]: 'failed' })); set((x) => ({ ...x, [p]: { t: p === 'Oslo' ? -4 : 21, c: p === 'Oslo' ? 'snow' : 'clear', hours: Array.from({ length: 24 }, (_, i) => ({ time: `2026-12-28T${String(i).padStart(2, '0')}:00`, temperature: i, condition: 'rain', rain: i / 24 })), days: [{ date: '2026-12-28', high: 3, low: -4, condition: 'snow' }, { date: '2026-12-29', high: 6, low: null, condition: 'rain' }] } })) }
  useEffect(() => { void get('Oslo', 300); void get('Lima', 900) }, [])
  const d = (v: number | null) => (v === null ? null : f ? Math.round(v * 1.8 + 32) : v)
  return <main className="p-4"><GlassButton onClick={() => setF(!f)}>{f ? 'F' : 'C'}</GlassButton><div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-3">{['Oslo', 'Lima'].map((p) => { const x = w[p]; const ok = x && x !== 'failed'; return <div key={p}><GlassWeatherCard place={p} temperature={ok ? d(x.t) : null} condition={ok ? x.c : 'cloudy'} unit={f ? 'fahrenheit' : 'celsius'} hours={ok ? x.hours.map((h: any) => ({ ...h, temperature: d(h.temperature) })) : undefined} days={ok ? x.days.map((h: any) => ({ ...h, high: d(h.high), low: d(h.low) })) : undefined} note={x === 'failed' ? 'Could not be asked' : undefined} />{x === 'failed' && <GlassButton onClick={() => get(p, 200)}>Again</GlassButton>}</div> })}</div></main>
}
/** Splits a bill: the calculator's number is the parent's, rounded to cents, with a memory. */
export function Bill() {
  const [v, set] = useState<number | null>(0), [mem, setMem] = useState(0), [n, setN] = useState<number | null>(3), [last, setLast] = useState('')
  return <main className="flex max-w-xs flex-col gap-3 p-4"><div className="flex gap-2"><GlassButton onClick={() => setMem((m) => m + (v ?? 0))}>M+</GlassButton><GlassButton onClick={() => set(mem)}>MR</GlassButton></div><GlassCalculator value={v} onValueChange={(x) => set(x === null ? null : Math.round(x * 100) / 100)} onResult={(r, s) => setLast(`${s} = ${r}`)} /><GlassNumberInput aria-label="People" value={n} onValueChange={setN} min={1} /><p data-v="">{v === null ? '-' : (v / (n || 1)).toFixed(2)}</p><p data-l="">{last}</p></main>
}
