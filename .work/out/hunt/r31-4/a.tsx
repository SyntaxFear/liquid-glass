import { startTransition, useEffect, useOptimistic, useRef, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => { (w().log ??= []).push(x) }
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

/** Chores of a home: the last tick throws it; one is unticked and ticked again; the list is emptied for tomorrow. */
export const Chores = () => {
  const [done, set] = useState([true, true, false]); const all = done.every(Boolean)
  return <GlassCard className="w-full max-w-sm p-5"><GlassConfetti active={all} onEnd={() => say('end')} className="w-full"><h2 className="text-[17px] font-semibold">{all ? 'All done' : 'Today'}</h2></GlassConfetti>
    {['Dishes', 'Bins', 'Plants'].map((n, i) => <Checkbox key={n} label={n} checked={done[i]} onChange={(on) => set((d) => d.map((x, k) => (k === i ? on : x)))} />)}
    <GlassButton onClick={() => set([false, false, false])}>Tomorrow</GlassButton></GlassCard>
}
/** A best time, told in a sheet that comes up from the bottom, thrown as the sheet comes. */
export const Best = () => <GlassSheet side="bottom"><GlassSheetTrigger>Finish run</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>5 km in 24:10</GlassSheetTitle><GlassSheetBody><GlassConfetti active onEnd={() => say('end')}><p id="best">Your best yet</p></GlassConfetti></GlassSheetBody></GlassSheetContent></GlassSheet>
/** Sent from a button that is replaced at the same moment. */
export const Sent = () => { const [s, set] = useState(false); return s ? <GlassConfetti active><p>Thank you</p></GlassConfetti> : <GlassButton onClick={async (e) => { const b = e.currentTarget; await wait(200); void throwConfetti(b, { colors: ['gold', 'rgb(0 0 255 / 50%)', 'oklch(0.7 0.2 30)'] }).then(() => say('over')); set(true) }}>Subscribe</GlassButton> }

const walk = (n: number, base: number, of: (i: number) => string) => Array.from({ length: n }, (_, i) => { const a = base * (1 + 0.05 * Math.sin(i / 3)), b = base * (1 + 0.05 * Math.sin((i + 1) / 3)); return { t: of(i), open: a, close: b, high: Math.max(a, b) * 1.01, low: Math.min(a, b) * 0.99 } })
const DATA: Record<string, ReturnType<typeof walk>> = {
  day: walk(24, 2410, (i) => new Date(Date.UTC(2026, 9, 25, i)).toISOString()), month: walk(22, 2380, (i) => `2026-10-${String(i + 1).padStart(2, '0')}`), year: walk(52, 2200, (i) => new Date(Date.UTC(2026, 0, 2 + i * 7)).toISOString().slice(0, 10)),
}
/** The price of gold: a range, a currency, a head that says the candle that is pointed at, a price that moves. */
export const Gold = () => {
  const [r, setR] = useState('month'), [cur, setCur] = useState<string | null>('USD'), [at, setAt] = useState<number | null>(null), [live, setLive] = useState(0)
  useEffect(() => { const t = setInterval(() => setLive((x) => x + 1), 700); return () => clearInterval(t) }, [])
  const k = cur === 'JPY' ? 150 : 1, base = DATA[r]
  const rows = base.map((d, i) => { const c = i === base.length - 1 ? d.close + (live % 5) * 6 : d.close; return { t: d.t, open: d.open * k, close: c * k, high: Math.max(d.high, c) * k, low: d.low * k } })
  const read = rows[at ?? rows.length - 1]
  return <GlassPanel className="flex w-full max-w-2xl flex-col gap-4 p-5"><div className="flex flex-wrap items-center gap-3"><b id="head">{new Intl.NumberFormat('en', { style: 'currency', currency: cur ?? 'USD' }).format(read.close)}</b><GlassTabs aria-label="Range" size="sm" value={r} onValueChange={(v) => { setR(v); setAt(null) }} options={[{ value: 'day', label: 'Day' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} /><GlassSelect label="Currency" value={cur} onValueChange={setCur} options={[{ value: 'USD', label: 'Dollar' }, { value: 'JPY', label: 'Yen' }]} /></div>
    <GlassCandlestickChart aria-label="Gold" data={rows} x="t" active={at} onActiveChange={setAt} format={{ style: 'currency', currency: cur ?? 'USD' }}>{({ y, x }) => <g data-line=""><line x1={x(0)} x2={x(rows.length - 1)} y1={y(rows[0].open)} y2={y(rows[0].open)} stroke="currentColor" /></g>}</GlassCandlestickChart></GlassPanel>
}
/** Coins that cost next to nothing, one candle alone, all prices the same. */
export const Coins = () => <div className="grid gap-6">{[walk(12, 0.0000123, (i) => `2026-10-${10 + i}`), walk(1, 40, () => '2026-10-10'), Array.from({ length: 5 }, (_, i) => ({ t: `2026-10-1${i}`, open: 1, high: 1, low: 1, close: 1 }))].map((d, i) => <GlassCandlestickChart key={i} aria-label={`c${i}`} data={d} x="t" height={160} format={i === 0 ? { maximumSignificantDigits: 3 } : undefined} />)}</div>

/** React's own optimistic state, as its docs show it; the second request fails. */
const Recipe = ({ fails, name }: { fails?: boolean; name: string }) => {
  const [post, set] = useState({ liked: false, likes: 41 })
  const [seen, add] = useOptimistic(post, (p, liked: boolean) => ({ liked, likes: p.likes + (liked ? 1 : -1) }))
  return <GlassLikeButton label={name} pressed={seen.liked} count={seen.likes} onPressedChange={(on) => { say(name, on); startTransition(async () => { add(on); await wait(400); if (!fails) startTransition(() => set((p) => ({ liked: on, likes: p.likes + (on ? 1 : -1) }))) }) }} />
}
export const Recipes = () => <div className="flex gap-3"><Recipe name="Soup" /><Recipe name="Bread" fails /></div>
/** A card that is a link; the picture is liked by a double tap too; an undo in words beside it. */
export const Photo = () => {
  const [on, set] = useState(false)
  return <GlassCard className="w-72 overflow-clip p-0"><a href="#photo" className="block"><div id="pic" className="h-48 bg-[#d9694a]" onDoubleClick={() => set(true)} /></a><div className="flex items-center justify-between p-3"><GlassLikeButton variant="soft" pressed={on} count={on ? 1000 : 999} onPressedChange={set} label="Like the photo" /><button className="text-sm underline" onClick={() => set(false)}>{on ? 'You and 999 others' : '999 people'}</button></div></GlassCard>
}

const pic = (a: string, b: string, wd: number, h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${wd}" height="${h}" viewBox="0 0 ${wd} ${h}"><path fill="${a}" d="M0 0h${wd}v${h}H0z"/><path fill="${b}" d="M${wd / 2} 0h${wd / 2}v${h / 2}H${wd / 2}z"/><circle cx="${wd / 4}" cy="${h / 4}" r="${h / 12}" fill="#fff"/><path stroke="#000" stroke-width="6" d="M0 0L${wd} ${h}M${wd} 0L0 ${h}"/></svg>`)}`
/** A stamp in a shop: `fill` as next/image has it, whole in its frame, thumbnails, other colours. */
export const Stamp = () => {
  const [i, set] = useState(0); const S = [pic('#f2c14e', '#2f6f9e', 600, 900), pic('#68a568', '#d9483a', 1200, 500)]
  return <div className="flex w-full max-w-md flex-col gap-3"><GlassMagnifier zoom={3} rest={{ x: 50, y: 50 }} className="aspect-square bg-white"><img src={S[i]} alt="A stamp" loading="lazy" decoding="async" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }} /></GlassMagnifier><div className="flex gap-2">{S.map((s, k) => <button key={k} aria-label={`Stamp ${k + 1}`} onClick={() => set(k)}><img src={s} alt="" className="h-12" /></button>)}</div></div>
}
/** A ticket's small print as a table in a dialog, with a caption of the page's own. */
export const Print = () => <GlassDialog><GlassDialogTrigger>Seat plan</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Seat plan</GlassDialogTitle><GlassMagnifier size="sm" className="h-60"><table className="size-full bg-white text-[9px] text-black"><tbody>{Array.from({ length: 12 }, (_, r) => <tr key={r}>{Array.from({ length: 10 }, (_, c) => <td key={c} className={`border border-black/20 text-center ${r === 5 && c === 5 ? 'bg-[#d9483a] text-white' : ''}`}>{r + 1}{'ABCDEFGHIJ'[c]}</td>)}</tr>)}</tbody></table></GlassMagnifier></GlassDialogContent></GlassDialog>

/** A library's terminal: a search, tags, how many, a note; what is written is seen beside. */
export const Library = () => {
  const [tags, setTags] = useState<string[]>([]), [note, setNote] = useState(''), [show, setShow] = useState(false), [q, setQ] = useState('')
  return <form onSubmit={(e) => { e.preventDefault(); say('sent', Object.fromEntries(new FormData(e.currentTarget))) }} className="grid w-full max-w-xl gap-3">
    <GlassInput aria-label="Title" name="title" value={q} onChange={(e) => setQ(e.target.value)} clearLabel="Clear title" />
    <GlassTagsInput aria-label="Tags" value={tags} onValueChange={setTags} className="w-full" />
    <GlassNumberInput aria-label="Copies" name="copies" defaultValue={1} min={1} max={20} />
    <GlassTextarea aria-label="Note" name="note" value={note} onChange={(e) => setNote(e.target.value.toUpperCase())} rows={2} maxLength={8} />
    <div className="flex gap-2"><GlassInput aria-label="Card" name="pin" type={show ? 'text' : 'password'} /><GlassButton type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</GlassButton></div>
    <GlassButton type="submit">Ask for it</GlassButton><output id="state">{JSON.stringify({ q, tags, note })}</output><GlassVirtualKeyboard extra={['.', ',']} /></form>
}
/** Georgian, and a field told by `target`; a line written without form. */
export const Georgian = () => { const t = useRef<HTMLInputElement>(null); const [v, set] = useState(''); return <div className="grid gap-3"><GlassInput ref={t} aria-label="Name" value={v} onChange={(e) => set(e.target.value)} /><GlassInput aria-label="Other" /><GlassVirtualKeyboard target={t} locale="ka" layout={{ rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] }} /><output id="v">{v}</output></div> }
/** The search of a site and its keyboard. */
export const Find = () => <div className="grid gap-40"><GlassSearch label="Search" placeholder="Search" className="w-full max-w-md" onAction={(i) => say('open', i.value)} layers={[{ value: 'b', label: 'Books', icon: <i>b</i>, items: [{ value: 'emma', label: 'Emma' }, { value: 'dune', label: 'Dune' }] }]} /><GlassVirtualKeyboard /></div>
export const Glass = () => <div className="grid grid-cols-2 gap-5"><Gold /><Stamp /><Photo /><Chores /><GlassVirtualKeyboard className="col-span-2" /></div>
