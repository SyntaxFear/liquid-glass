import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassMap, type GlassMapHandle } from '@/components/liquid-glass/glass-map'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w['L' + n] = [...(w['L' + n] ?? []), v])
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const candles = (n: number, base: number, step: number) => Array.from({ length: n }, (_, i) => { const a = (k: number) => base * (1 + 0.12 * Math.sin(k / 4 + base) + 0.03 * Math.sin(k * 1.9)); const [o, c] = [a(i), a(i + 1)]; return { day: new Date(Date.UTC(2026, 9, 1 - (n - i) * step)).toISOString().slice(0, 10), open: +o.toFixed(2), high: +(Math.max(o, c) * 1.02).toFixed(2), low: +(Math.min(o, c) * 0.98).toFixed(2), close: +c.toFixed(2) } })
const SHARES = [{ id: 'tea', name: 'Black Sea Tea', kind: 'Food', price: 41 }, { id: 'wine', name: 'Kakheti Wine', kind: 'Food', price: 86 }, { id: 'rail', name: 'Night Rail', kind: 'Travel', price: 212 }, { id: 'ferry', name: 'Batumi Ferries', kind: 'Travel', price: 17 }, { id: 'sun', name: 'Sunny Roofs', kind: 'Power', price: 130 }]
const usd = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } as const
export const Money = () => {
  const [toast] = useState(() => createToaster())
  const [have, setHave] = useState<Record<string, number>>({ tea: 40, wine: 12, rail: 9, ferry: 100, sun: 0 })
  const [who, setWho] = useState('rail'); const [range, setRange] = useState('90'); const [tile, setTile] = useState<number | null>(null)
  const [buy, setBuy] = useState(false); const [amount, setAmount] = useState(''); const [busy, setBusy] = useState(false); const [live, setLive] = useState(0)
  const share = SHARES.find((s) => s.id === who)!
  const [data, setData] = useState<ReturnType<typeof candles>>([])
  useEffect(() => { let on = true; void wait(250).then(() => on && setData(range === '90' ? candles(64, share.price, 1) : candles(52, share.price, 7))); return () => { on = false } }, [who, range])
  useEffect(() => { const t = setInterval(() => setLive((n) => n + 1), 700); return () => clearInterval(t) }, [])
  const rows = useMemo(() => data.map((d, i) => (i === data.length - 1 ? { ...d, close: +(d.close + (live % 3)).toFixed(2), high: d.high + 3 } : d)), [data, live])
  const groups = ['Food', 'Travel', 'Power'].map((k) => ({ label: k, children: SHARES.filter((s) => s.kind === k).map((s) => ({ label: s.name, value: s.price * have[s.id] })) }))
  const flat = groups.flatMap((g) => g.children); const all = flat.reduce((n, f) => n + f.value, 0)
  w.state = { have, who, tile, amount, buy, all }
  return <div className="mx-auto max-w-5xl px-4 pb-24 text-neutral-900 dark:text-white"><GlassPageHeader title="Your shares" description="Kept since May" actions={<GlassSoftButton size="lg" variant="solid" onClick={() => { setAmount(''); setBuy(true) }}>Buy</GlassSoftButton>} />
    <main className="grid grid-cols-1 gap-8"><GlassStatGroup><GlassStat label="All of it" value={all} format={usd} /><GlassStat label="Shares" value={Object.values(have).reduce((a, b) => a + b, 0)} /></GlassStatGroup>
      <section id="price"><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">{share.name}</h2><GlassTabs aria-label="Range" size="sm" value={range} onValueChange={setRange} options={[{ value: '90', label: '3 months' }, { value: '365', label: 'A year' }]} /></div>
        <GlassCandlestickChart aria-label={share.name} data={rows} x="day" format={{ style: 'currency', currency: 'USD' }}>{({ y, left, right }: any) => <path d={`M${left ?? 0} ${y(share.price)}H${right ?? 600}`} stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 4" />}</GlassCandlestickChart></section>
      <section id="tiles"><h2 className="mb-3 text-xl font-semibold">What it is made of</h2><GlassTreemap aria-label="What it is made of" data={groups} active={tile} onActiveChange={(i) => { setTile(i); if (i !== null) setWho(SHARES.find((s) => s.name === flat[i].label)!.id) }} format={usd} valueLabel="Worth" height={260} /></section>
      <GlassTable aria-label="Shares"><GlassTableHeader><GlassTableRow><GlassTableHead>Name</GlassTableHead><GlassTableHead numeric>Shares</GlassTableHead><GlassTableHead numeric>Worth</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{SHARES.map((s) => <GlassTableRow key={s.id} selected={s.id === who} onClick={() => setWho(s.id)}><GlassTableCell>{s.name}</GlassTableCell><GlassTableCell numeric>{have[s.id]}</GlassTableCell><GlassTableCell numeric>${s.price * have[s.id]}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable></main>
    <GlassSheet open={buy} onOpenChange={setBuy}><GlassSheetContent><GlassSheetTitle>Buy {share.name}</GlassSheetTitle><GlassSheetBody><div className="mx-auto grid max-w-72 gap-4 pb-4"><output className="text-center text-5xl font-semibold tabular-nums">${amount || '0'}</output><p className="text-center text-sm">{(Number(amount) / share.price).toFixed(2)} shares</p><GlassNumberKeypad type="decimal" maxLength={5} value={amount} onValueChange={setAmount} disabled={busy} className="w-full" />
      <GlassButton size="lg" disabled={!Number(amount) || busy} onClick={async () => { setBusy(true); await wait(500); setBusy(false); setHave((h) => ({ ...h, [who]: h[who] + Math.round(Number(amount) / share.price) })); setBuy(false); toast('Bought') }}>Buy now</GlassButton></div></GlassSheetBody></GlassSheetContent></GlassSheet><GlassToaster toaster={toast} title="Notes" /></div>
}
const GOODS = [{ code: '4006381333931', name: 'Black tea' }, { code: '5901234123457', name: 'Olive oil' }, { code: '9780201379624', name: 'Sea salt' }]
const STORES = [{ id: 'port', label: 'Port', lat: 41.65, lng: 41.64 }, { id: 'hill', label: 'Hill', lat: 41.66, lng: 41.69 }, { id: 'airport', label: 'Airport', lat: 41.61, lng: 41.6 }]
export const Stock = () => {
  const [toast] = useState(() => createToaster())
  const [on, setOn] = useState(false); const [stream, setStream] = useState<MediaStream>(); const what = useRef<string | null>(null)
  const [count, setCount] = useState<Record<string, Record<string, number>>>({ port: {}, hill: { 4006381333931: 12 }, airport: {} }); const [store, setStore] = useState<string | null>('port')
  const [edit, setEdit] = useState<string | null>(null); const [n, setN] = useState(''); const map = useRef<GlassMapHandle>(null); const [view, setView] = useState('scan')
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), g = c.getContext('2d')!; let k = 0; const t = setInterval(() => { g.fillStyle = k++ % 2 ? '#5a6068' : '#5a6069'; g.fillRect(0, 0, 640, 480); if (what.current) { g.fillStyle = '#fff'; g.fillRect(200, 180, 240, 120) } }, 60); setStream(c.captureStream()); return () => clearInterval(t) }, [])
  const detector = useMemo(() => ({ detect: async () => (what.current ? [{ rawValue: what.current, format: 'ean_13', boundingBox: { x: 200, y: 180, width: 240, height: 120 } }] : []) }), [])
  const here = count[store ?? 'port']; w.show = (c: string | null) => { what.current = c }; w.state = { count, store, on, edit, n, view }
  const add = (code: string) => { log('scan', code); const good = GOODS.find((g) => g.code === code); if (!good) return void toast('Nobody knows ' + code); setCount((all) => ({ ...all, [store ?? 'port']: { ...all[store ?? 'port'], [code]: (all[store ?? 'port'][code] ?? 0) + 1 } })) }
  return <div className="mx-auto max-w-4xl px-4 pb-24 text-neutral-900 dark:text-white"><GlassPageHeader title="Stock" actions={<GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'scan', label: 'Count' }, { value: 'map', label: 'Stores' }]} />} />
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2" hidden={view !== 'scan'} style={view !== 'scan' ? { display: 'none' } : undefined}><GlassBarcodeScanner continuous active={on} onActiveChange={(v) => { log('on', v); setOn(v) }} stream={stream} detector={detector} formats={['ean_13']} onScan={({ value }) => add(value)} />
      <GlassPanel className="h-fit p-4"><h2 className="text-[17px] font-semibold">{STORES.find((s) => s.id === store)?.label ?? 'Port'}</h2><ul>{GOODS.map((g) => <li key={g.code} className="flex min-h-11 items-center justify-between gap-3"><span>{g.name}</span><GlassSoftButton aria-label={`${g.name}: ${here[g.code] ?? 0}, change`} onClick={() => { setN(String(here[g.code] ?? '')); setEdit(g.code) }}>{here[g.code] ?? 0}</GlassSoftButton></li>)}</ul></GlassPanel></div>
    <div style={view !== 'map' ? { display: 'none' } : undefined} className="grid gap-4"><GlassMap ref={map} aria-label="Stores" className="h-96" places={STORES.map((s) => ({ ...s, detail: `${Object.values(count[s.id]).reduce((a, b) => a + b, 0)} things` }))} selected={store} onSelectedChange={(v) => { log('store', v); setStore(v) }} actions={<GlassButtonGroupItem aria-label="All stores" onClick={() => map.current?.fit()}>◎</GlassButtonGroupItem>} /><GlassTreemap aria-label="Where it is" height={180} data={STORES.map((s) => ({ label: s.label, value: Object.values(count[s.id]).reduce((a, b) => a + b, 0) }))} /></div>
    <GlassDialog open={!!edit} onOpenChange={(o) => !o && setEdit(null)}><GlassDialogContent className="w-80"><GlassDialogTitle>{GOODS.find((g) => g.code === edit)?.name ?? 'Count'}</GlassDialogTitle><div className="mt-3 grid gap-4"><output className="text-center text-4xl font-semibold">{n || '0'}</output><GlassNumberKeypad value={n} onValueChange={setN} maxLength={4} className="w-full" /><GlassSoftButton size="xl" variant="solid" onClick={() => { setCount((all) => ({ ...all, [store ?? 'port']: { ...all[store ?? 'port'], [edit!]: Number(n) } })); setEdit(null) }}>Set</GlassSoftButton></div></GlassDialogContent></GlassDialog><GlassInput aria-label="Note" className="mt-6" /><GlassToaster toaster={toast} title="Notes" /></div>
}
/** Returns at a counter: the parcel is scanned in a dialog, once, and the server may not know it. */
export const Returns = () => {
  const [open, setOpen] = useState(false); const [got, setGot] = useState(''); const [bad, setBad] = useState(''); const [stream, setStream] = useState<MediaStream>()
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }), g = c.getContext('2d')!; let k = 0; const t = setInterval(() => { g.fillStyle = k++ % 2 ? '#5a6068' : '#5a6069'; g.fillRect(0, 0, 640, 480) }, 60); setStream(c.captureStream()); return () => clearInterval(t) }, [])
  const started = useRef(0); w.code = w.code ?? null
  return <div className="p-4"><GlassButton onClick={() => { setBad(''); setOpen(true) }}>Scan a parcel</GlassButton><output id="got">{got}</output>
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Scan a parcel</GlassDialogTitle><form onSubmit={(e) => { e.preventDefault(); log('form', 1) }}><GlassBarcodeScanner className="mt-3" defaultActive stream={stream} detector={async () => { started.current++; await wait(200); return { detect: async () => (w.code ? [{ rawValue: w.code, format: 'code_128', boundingBox: { x: 200, y: 180, width: 240, height: 120 } }] : []) } }} onScan={async ({ value, typed }) => { log('scan', value + (typed ? ' typed' : '')); await wait(300); if (value === 'P-1') { setGot(value); setOpen(false) } else setBad(value + ' is not ours') }} /></form><p id="bad" role="status">{bad}</p></GlassDialogContent></GlassDialog></div>
}
