import { useEffect, useMemo, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { createVirtualListController, GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const W = window as any

// A list with Sort, delete, a page left and come back to
const names = Array.from({ length: 900 }, (_, i) => ({ id: i, name: `Boat ${String(i).padStart(3, '0')}` }))
function Boats({ from, keep }: { from: number; keep: (n: number) => void }) {
  const [all, setAll] = useState(names), [down, setDown] = useState(false), [list] = useState(createVirtualListController)
  const items = useMemo(() => (down ? [...all].reverse() : all), [all, down])
  useEffect(() => { if (from) list.scrollTo(from, { align: 'start' }) }, [])
  return <div className="w-96"><GlassSoftButton onClick={() => setDown(!down)}>Sort</GlassSoftButton><GlassSoftButton onClick={() => setAll((l) => [{ id: Date.now(), name: 'Boat new' }, ...l])}>New</GlassSoftButton>
    <GlassVirtualList aria-label="Boats" items={items} itemKey={(b) => b.id} controller={list} className="h-80">{(b, i) => <GlassItem title={b.name} href={undefined} actions={<><GlassSoftButton size="sm" onClick={() => keep(i)}>Open {b.name}</GlassSoftButton><GlassSoftButton size="sm" onClick={() => setAll((l) => l.filter((x) => x.id !== b.id))}>Delete {b.name}</GlassSoftButton></>} />}</GlassVirtualList></div>
}
export function Back() { const [at, setAt] = useState(0), [open, setOpen] = useState(false); return open ? <GlassButton onClick={() => setOpen(false)}>Back</GlassButton> : <Boats from={at} keep={(n) => { setAt(n); setOpen(true) }} /> }

// Two crews started by one button
export function Race() {
  const [on, setOn] = useState(false), [times, setTimes] = useState<Record<string, number>>({}), [n, setN] = useState(0), [laps, setLaps] = useState<number[]>([])
  W.times = times; W.laps = laps
  return <div className="flex gap-4"><GlassButton onClick={() => setOn(!on)}>{on ? 'Stop both' : 'Start both'}</GlassButton><GlassButton onClick={() => { setOn(false); setN(n + 1); setLaps([]) }}>New race</GlassButton>
    <GlassStopwatch key={`a${n}`} aria-label="Red" size="sm" running={on} onRunningChange={(r, ms) => { setOn(r); setTimes((t) => ({ ...t, red: ms })) }} laps={laps} onLapsChange={setLaps} onReset={() => W.reset = 1} /><GlassStopwatch key={`b${n}`} aria-label="Blue" size="sm" precision={1} running={on} onRunningChange={(r, ms) => { setOn(r); setTimes((t) => ({ ...t, blue: ms })) }} /></div>
}

// A PIN kept by the page: the wrong one is wiped as it is complete; presets of an amount
export function Pad() {
  const [pin, setPin] = useState(''), [sum, setSum] = useState('')
  W.pin = pin; W.sum = sum; W.done ??= []
  return <div className="flex gap-4"><div><output id="pin">{pin}</output><GlassNumberKeypad value={pin} onValueChange={setPin} maxLength={4} onComplete={(v) => { W.done.push(v); if (v !== '2580') setPin('') }} labels={{ pad: 'Pin' }} /></div>
    <div><output id="sum">{sum}</output><div className="flex gap-1">{['5', '10', '20.00'].map((v) => <GlassSoftButton key={v} onClick={() => setSum(v)}>£{v}</GlassSoftButton>)}</div><GlassNumberKeypad type="decimal" maxLength={4} value={sum} onValueChange={setSum} labels={{ pad: 'Sum' }} /></div></div>
}

// A chart and a table that point at each other; data that is on its way
type C = { crew: string; h: number; t: number }
const crews: C[] = Array.from({ length: 12 }, (_, i) => ({ crew: `Crew ${i + 1}`, h: 2 + ((i * 5) % 12), t: 500 - 10 * ((i * 5) % 12) }))
export function Both() {
  const [active, setActive] = useState<number | null>(null), [most, setMost] = useState(12), [rows, setRows] = useState<C[]>([]), [word, setWord] = useState<number | null>(null)
  useEffect(() => { const t = setTimeout(() => setRows(crews), 500); return () => clearTimeout(t) }, [])
  const data = rows.slice(0, most); W.active = active; W.word = word
  const words = data.map((c, i) => ({ label: `w${c.crew}`, value: 40 - i * 3 }))
  return <div className="grid w-[900px] grid-cols-2 gap-4"><GlassScatterPlot aria-label="Crews" data={data} x="h" y="t" label="crew" active={active} onActiveChange={setActive} /><div><GlassSoftButton onClick={() => setMost(most === 12 ? 4 : 12)}>Fewer</GlassSoftButton>{data.map((c, i) => <button key={c.crew} data-on={i === active} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} className="block w-40 data-[on=true]:font-bold">{c.crew}</button>)}</div>
    <GlassRadarChart aria-label="Marks" data={data.slice(0, 6)} x="crew" series={[{ key: 'h', label: 'Hours' }]} /><div><GlassWordCloud aria-label="Words" data={words} active={word} onActiveChange={setWord} height={200} /><p id="quote">{word === null ? 'Point at a word' : words[word]?.label}</p></div></div>
}

// Birthday: days follow the month. Pictures in a gallery. Recent countries.
export function Follow() {
  const [m, setM] = useState(1), [d, setD] = useState<any>(31), [c, setC] = useState<string | null>(null), [recent, setRecent] = useState<string[]>(['GB']), [only, setOnly] = useState<string[]>([])
  const days = Array.from({ length: [31, 28, 31, 30, 31, 30][m - 1] }, (_, i) => i + 1)
  useEffect(() => { const t = setTimeout(() => setOnly(['FR', 'DE', 'GB', 'GE', 'JP']), 600); return () => clearTimeout(t) }, [])
  W.f = { m, d, c }
  return <div className="flex gap-6"><GlassWheelPicker aria-label="Birthday"><GlassWheel aria-label="Day" options={days} value={d} onValueChange={setD} /><GlassWheel aria-label="Month" options={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((label, i) => ({ value: i + 1, label }))} value={m} onValueChange={(v: any) => { setM(v); setD((x: number) => Math.min(x, [31, 28, 31, 30, 31, 30][v - 1])) }} /></GlassWheelPicker>
    <GlassCountryPicker aria-label="Recent" suggested={recent} suggestedLabel="Recent" value={c} onValueChange={(v) => { setC(v); if (v) setRecent((r) => [v, ...r.filter((x) => x !== v)].slice(0, 3)) }} /><GlassCountryPicker aria-label="Late" countries={only} defaultValue="fr" /></div>
}
const pic = (hue: string, n: string, w = 1200) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${w * 0.6}" viewBox="0 0 200 120"><path fill="${hue}" d="M0 0h200v120H0z"/><text x="60" y="80" font-size="60" fill="#fff">${n}</text></svg>`)}`
export function Album() {
  const [n, setN] = useState(0), all = [pic('#0a84ff', 'A1'), pic('#d9483a', 'B2'), pic('#1f7a4d', 'C3')]
  return <GlassDialog><GlassDialogTrigger>Album</GlassDialogTrigger><GlassDialogContent className="w-[34rem] max-w-full"><GlassDialogTitle>Regatta</GlassDialogTitle><GlassMagnifier className="aspect-[5/3]" zoom={2}><img src={all[n]} alt={`Photo ${n + 1}`} /></GlassMagnifier><div className="flex gap-2">{all.map((_, i) => <GlassSoftButton key={i} onClick={() => setN(i)}>Photo {i + 1}</GlassSoftButton>)}</div><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
}

// Refund in a dialog that becomes its result; receipts in other money
export function Refund() {
  const [state, setState] = useState<'ask' | 'pending' | 'done'>('ask'), [open, setOpen] = useState(false)
  return <><GlassDialog open={open} onOpenChange={(o) => { setOpen(o); if (o) setState('ask') }}><GlassDialogTrigger>Refund</GlassDialogTrigger><GlassDialogContent aria-label="Refund">{state === 'ask' ? <><GlassDialogTitle>Give £9.65 back?</GlassDialogTitle><GlassButton onClick={() => { setState('pending'); setTimeout(() => setState('done'), 700) }}>Give it back</GlassButton></> : <GlassResultPage size="md" autoFocus kind={state} title={state === 'done' ? 'It is on its way' : 'One moment'} actions={state === 'done' && <GlassResultPageAction onClick={() => setOpen(false)}>Done</GlassResultPageAction>}>To the card ending 4242</GlassResultPage>}</GlassDialogContent></GlassDialog>
    <div className="mt-4 flex items-start gap-4"><GlassReceipt title="Refund" currency="EUR" locale="de" items={[{ id: 'a', title: 'Regenjacke für lange Ausfahrten', price: -129.9 }, { id: 'b', title: 'Kaffee', price: 0.1, quantity: 3 }]} payments={[{ label: 'Visa', amount: -129.6 }]} prints={false} /><GlassReceipt title="東京ボート" currency="JPY" locale="ja" items={[{ id: 'a', title: 'ラーメン', price: 1200, quantity: 2 }]} adjustments={[{ label: '税', amount: null }]} /><GlassReceipt title="Free day" items={[{ id: 'a', title: 'Trial outing', price: 0 }]} total={0} /></div></>
}
export function Live() {
  const [v, setV] = useState(20); useEffect(() => { const t = setInterval(() => setV((x) => (x >= 130 ? 20 : x + 10)), 400); return () => clearInterval(t) }, []); W.v = v
  return <GlassItemGroup aria-label="Pool"><GlassItem title="Pool" description="Heated" actions={<GlassGauge size="sm" aria-label="Pool" value={v} format={{ style: 'percent' }} />} /><GlassItem title="Sauna" actions={<GlassGauge size="sm" aria-label="Sauna" value={v / 2} max={60} format={{ style: 'unit', unit: 'celsius' }} zones={[{ from: 20, label: 'Warm', tone: 'orange' }]} />} /></GlassItemGroup>
}
