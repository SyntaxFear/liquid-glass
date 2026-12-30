import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassHeatmap, GlassHeatmapDays, type GlassHeatmapCell } from '@/components/liquid-glass/glass-heatmap'
import { GlassWorldClock } from '@/components/liquid-glass/glass-world-clock'
import { GlassFlipClock } from '@/components/liquid-glass/glass-flip-clock'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
type Row = { t: string; open: number; high: number; low: number; close: number }
const walk = (n: number, step: number, seed: number): Row[] => Array.from({ length: n }, (_, i) => { const at = (k: number) => 100 + 14 * Math.sin((k + seed) / 5) + 3 * Math.sin(k * 2.1), o = at(i), c = at(i + 1); return { t: new Date(Date.UTC(2026, 9, 1, 9) + i * step).toISOString(), open: +o.toFixed(2), close: +c.toFixed(2), high: +(Math.max(o, c) + 1.5).toFixed(2), low: +(Math.min(o, c) - 1.5).toFixed(2) } })
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], HOURS = Array.from({ length: 10 }, (_, i) => `${i + 9}:00`)
const YEAR = Array.from({ length: 300 }, (_, i) => ({ date: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10), value: (i * 7) % 11 })).filter((d) => d.value > 3)
export const Desk = () => {
  const [sym, setSym] = useState<'TEA' | 'OIL' | 'NEW'>('TEA'), [range, setRange] = useState<'h' | 'd'>('d'), [rows, setRows] = useState<Row[] | null>(null), [err, setErr] = useState(false), [tries, setTries] = useState(0), [at, setAt] = useState<number | null>(null)
  useEffect(() => { let on = true; setRows(null); setErr(false); wait(800).then(() => { if (!on) return; if (sym === 'OIL' && !tries) return setErr(true); setRows(sym === 'NEW' ? [] : walk(range === 'd' ? 40 : 90, range === 'd' ? 864e5 : 36e5, sym === 'OIL' ? 9 : 0)) }); return () => void (on = false) }, [sym, range, tries])
  useEffect(() => { const t = setInterval(() => w().live !== false && setRows((r) => { if (!r?.length) return r; const l = r[r.length - 1]!, c = +(l.close + Math.sin(Date.now() / 300)).toFixed(2); return [...r.slice(0, -1), { ...l, close: c, high: Math.max(l.high, c), low: Math.min(l.low, c) }] }), 400); return () => clearInterval(t) }, [])
  const last = rows?.at(-1)
  const [cell, setCell] = useState<GlassHeatmapCell | null>(null), [kept, setKept] = useState<GlassHeatmapCell | null>(null), [book, setBook] = useState<(number | null)[][]>(() => DAYS.map((_, d) => HOURS.map((_, h) => (d === 6 ? null : (d * 13 + h * 7) % 23))))
  const [cities, setCities] = useState<{ timeZone: string; name?: string }[]>([{ timeZone: 'America/New_York' }, { timeZone: 'Europe/London' }, { timeZone: 'Asia/Tokyo' }]), [zone, setZone] = useState<string | null>(null)
  const zones = useMemo(() => ['Asia/Tbilisi', 'Asia/Kolkata', 'Australia/Sydney', 'America/Sao_Paulo', 'Asia/Tokyo'].map((v) => ({ value: v, label: v.split('/')[1]!.replace('_', ' ') })), [])
  const [poll, setPoll] = useState<{ value: string; label: string; votes: number }[] | null>(null), [vote, setVote] = useState<string | null>(null), [ended, setEnded] = useState(false)
  useEffect(() => { wait(1000).then(() => setPoll([{ value: 'mon', label: 'Monday', votes: 4 }, { value: 'wed', label: 'Wednesday', votes: 7 }, { value: 'fri', label: 'Friday', votes: 2 }])) }, [])
  useEffect(() => { const t = setInterval(() => setPoll((p) => p && p.map((o, i) => (i === 1 ? { ...o, votes: o.votes + 1 } : o))), 1500); return () => clearInterval(t) }, [])
  Object.assign(w(), { end: () => setEnded(true) })
  const cam = useRef({ x: 0, y: 0 }), dot = useRef<HTMLSpanElement>(null)
  return <div className="min-h-screen pb-16"><GlassNavbar className="sticky top-0 z-10"><GlassNavbarBrand href="#">Quay desk</GlassNavbarBrand></GlassNavbar>
    <main className="mx-auto grid max-w-6xl gap-5 px-4 pt-6 lg:grid-cols-[1fr_20rem]">
      <GlassPanel className="flex min-w-0 flex-col gap-4 p-5"><div className="flex flex-wrap items-center gap-3"><h2 className="me-auto text-[17px] font-semibold">{sym} <span data-last>{at !== null && rows?.[at] ? rows[at]!.close : last?.close}</span></h2><GlassTabs aria-label="What" size="sm" value={sym} onValueChange={(v) => setSym(v as 'TEA')} options={['TEA', 'OIL', 'NEW'].map((v) => ({ value: v as 'TEA', label: v }))} /><GlassTabs aria-label="Range" size="sm" value={range} onValueChange={(v) => setRange(v as 'd')} options={[{ value: 'h', label: 'Hours' }, { value: 'd', label: 'Days' }]} /></div>
        {err ? <div className="grid h-60 place-items-center"><GlassButton onClick={() => setTries(1)}>Try again</GlassButton></div> : <GlassCandlestickChart aria-label="Price" data={rows ?? []} x="t" xLabel="When" empty={rows ? 'No trade yet' : 'Loading'} format={{ style: 'currency', currency: 'USD' }} active={at} onActiveChange={setAt}>{({ y, left, right }) => last && <path d={`M${left} ${y(last.close)}H${right}`} stroke="currentColor" strokeOpacity={0.5} strokeDasharray="2 3" />}</GlassCandlestickChart>}</GlassPanel>
      <div className="flex min-w-0 flex-col gap-4"><GlassFlipClock seconds aria-label="Here" className="w-full" /><GlassWorldClock aria-label="Offices" cities={cities} onRemove={(c) => setCities((a) => a.filter((x) => x !== c))} /><GlassCombobox aria-label="Add a city" options={zones} value={zone} onValueChange={(v: any) => { if (v) setCities((a) => [...a, { timeZone: v }]); setZone(null) }} placeholder="Add a city" className="w-full" /></div>
      <GlassPanel className="flex min-w-0 flex-col gap-4 p-5"><h2 className="text-[17px] font-semibold">Berths</h2><GlassHeatmap id="berths" aria-label="Berths" rows={DAYS} columns={HOURS} data={book} emptyLabel="Shut" active={cell} onActiveChange={(c) => { setCell(c); if (c) setKept(c) }} /><div className="flex items-center gap-3"><p data-kept className="me-auto">{kept ? `${DAYS[kept.row]} ${HOURS[kept.column]}` : 'Choose an hour'}</p><GlassButton disabled={!kept} onClick={() => { const k = kept!; say(['book', k]); setBook((b) => b.map((r, i) => (i === k.row ? r.map((v, j) => (j === k.column ? (v ?? 0) + 5 : v)) : r))) }}>Book</GlassButton></div>
        <GlassDialog><GlassDialogTrigger>The year</GlassDialogTrigger><GlassDialogContent className="max-w-xl"><GlassDialogTitle>The year</GlassDialogTitle><GlassHeatmapDays id="year" aria-label="Year" data={YEAR} missing={0} tone="green" onActiveChange={(d) => d && say(d)} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></GlassPanel>
      <div className="flex min-w-0 flex-col gap-4">{poll && <GlassPoll question="When do we meet?" options={poll} value={vote} ended={ended} onValueChange={async (v) => { say(['vote', v]); await wait(150); if (v !== 'fri') setVote(v) }} note="Until noon" />}
        <GlassSheet><GlassSheetTrigger>Quay camera</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Quay camera</GlassSheetTitle><GlassSheetBody className="flex flex-col items-center gap-4"><div className="relative h-32 w-full overflow-hidden rounded-[20px] bg-[#7cc7e8]"><span ref={dot} data-dot className="absolute top-1/2 left-1/2 size-4 rounded-full bg-white" /></div><div className="flex gap-6"><GlassJoystick label="Move" onHold={({ x, y }, s) => { cam.current.x += x * 100 * s; cam.current.y -= y * 100 * s; if (dot.current) dot.current.style.translate = `${cam.current.x}px ${cam.current.y}px` }} onValueChange={(v) => say([v.x, v.y])} /><GlassJoystick label="Zoom" axis="y" size="md" onValueChange={(v) => say(['z', v.y])} /></div></GlassSheetBody></GlassSheetContent></GlassSheet></div>
    </main></div>
}
