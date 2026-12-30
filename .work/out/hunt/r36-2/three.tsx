// Steps 2 to 4 for Booking Slots, Candlestick Chart, Poll, Cascader, Like Button.
import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v?: unknown) => (w.log ??= []).push(v === undefined ? k : `${k} ${JSON.stringify(v)}`)
const times = (month: string, days: string[]) => days.flatMap((d) => ['09:00', '09:45', '14:00'].map((t) => `${month}-${d}T${t}`))
export const Book = () => {
  const [v, set] = useState<string | null>(null); const [slots, put] = useState(times('2026-10', ['16', '17', '20'])); const [wait, load] = useState(false); const [on, show] = useState(true)
  w.set = set; w.put = put; w.show = show; w.times = times; w.v = v
  const fetchMonth = async (m: string) => { log('month', m); load(true); await new Promise((r) => setTimeout(r, m === '2026-11' ? 500 : 100)); put((s) => [...new Set([...s, ...times(m, ['05', '12'])])]); load(false) }
  return <div className="flex flex-col gap-4">{on && <GlassBookingSlots slots={slots} value={v} onValueChange={(x) => { log('v', x); set(x) }} loading={wait} onMonthChange={fetchMonth} today="2026-10-15" name="slot" />}<GlassBookingSlots slots={times('2026-10', ['16', '17'])} defaultValue="2026-10-17T14:00" today="2026-10-15" onValueChange={(x) => log('own', x)} /></div>
}
const price = (n: number, base = 100) => Array.from({ length: n }, (_, i) => { const o = base + 10 * Math.sin(i / 3); return { day: `2026-09-${String(i + 1).padStart(2, '0')}`, open: o, close: o + 4 * Math.cos(i), high: o + 7, low: o - 7 } })
export const Live = () => {
  const [d, set] = useState(() => price(20)); const [a, act] = useState<number | null>(null); const [on, show] = useState(true); w.set = set; w.price = price; w.a = a; w.act = act; w.show = show
  return <div className="w-[34rem]">{on && <GlassCandlestickChart data={d} x="day" aria-label="Price" active={a} onActiveChange={(i) => { log('a', i); act(i) }} />}<GlassCandlestickChart data={price(20)} x="day" aria-label="Other" /></div>
}
const ask = [{ value: 'sv', label: 'Svaneti', votes: 12 }, { value: 'tu', label: 'Tusheti', votes: 7 }, { value: 'ka', label: 'Kakheti', votes: 3 }]
export const Votes = () => {
  const [v, set] = useState<string | null>(null); const [m, many] = useState<string[]>([]); const [o, put] = useState(ask); const [on, show] = useState(true); w.set = set; w.put = put; w.show = show; w.v = v; w.m = m; w.ask = ask
  return <form id="f" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }} className="grid w-80 gap-3">{on && <><GlassPoll question="One" name="one" options={o} value={v} onValueChange={(x) => { log('v', x); set(x) }} /><GlassPoll question="Many" name="many" multiple options={o} value={m} onValueChange={(x) => { log('m', x); many(x) }} /></>}<GlassPoll question="Own" name="own" options={o} onValueChange={(x) => log('own', x)} /><button type="reset">Reset</button><button>Send</button></form>
}
const lands = (l: string): GlassCascaderOption[] => [{ value: 'eu', label: l === 'de' ? 'Europa' : 'Europe', children: [] }, { value: 'as', label: l === 'de' ? 'Asien' : 'Asia', children: [] }, { value: 'xx', label: 'Nowhere' }]
export const Way = () => {
  const [v, set] = useState<string[] | null>(null); const [l, lang] = useState('en'); const [on, show] = useState(true); w.set = set; w.lang = lang; w.show = show; w.v = v
  const load = async (o: GlassCascaderOption, { signal }: { signal: AbortSignal }) => { log('load', o.value); await new Promise((r) => setTimeout(r, o.value === 'eu' ? 600 : 80)); log(signal.aborted ? 'late' : 'came', o.value); if (w.fail) { w.fail = false; throw new Error('off') } return o.value === 'eu' ? [{ value: 'pt', label: 'Portugal' }, { value: 'ge', label: 'Georgia' }] : [{ value: 'jp', label: 'Japan' }] }
  return <div className="grid gap-4">{on && <GlassCascader aria-label="Way" options={lands(l)} loadChildren={load} value={v} onValueChange={(x, o) => { log('v', [x, o.map((y) => y.label)]); set(x) }} search="Search" />}<GlassCascader aria-label="Own" options={lands(l)} loadChildren={load} onValueChange={(x) => log('own', x)} /></div>
}
export const Likes = () => {
  const [n, set] = useState(41); const [p, press] = useState(false); const [on, show] = useState(true); const [list, sort] = useState(() => Array.from({ length: 5 }, (_, i) => i)); w.show = show; w.sort = sort; w.n = n; w.p = p; w.set = set
  return <div className="flex flex-wrap gap-3">{on && <GlassLikeButton label="Own" count={41} onPressedChange={async (x) => { log('own', x); await new Promise((r) => setTimeout(r, w.ms ?? 100)); if (w.fail) { w.fail = false; throw new Error('off') } }} onPressError={() => log('failed')} />}{on && <GlassLikeButton label="Page" count={n} pressed={p} onPressedChange={(x) => { log('page', x); press(x); set((k) => k + (x ? 1 : -1)) }} />}{list.map((i) => <GlassLikeButton key={i} label={`Post ${i}`} count={i * 10} onPressedChange={(x) => log(`post ${i}`, x)} />)}</div>
}
