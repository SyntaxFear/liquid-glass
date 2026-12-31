import { useEffect, useMemo, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassShoppingCart } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const ROWS = ['A', 'B', 'C'].map((r) => ({ label: r, seats: [1, 2, 3, null, 4, 5, 6].map((n) => n && `${r}${n}`) }))
/** An evening at the theatre: the time decides what is taken, how many come is the most, a clock holds the seats, a ticket at the end. */
export function Show() {
  const [time, setTime] = useState<'17' | '20'>('17'); const [n, setN] = useState<number | null>(2); const [seats, setSeats] = useState<string[]>([]); const [until, setUntil] = useState<number | null>(null); const [taken, setTaken] = useState<Record<string, string[]>>({ 17: ['A1', 'A2'], 20: ['B3', 'B4', 'C1'] }); const [open, setOpen] = useState(false)
  const pick = (s: string[]) => { log('seats', s); setSeats(s); setUntil((u) => (s.length ? (u ?? Date.now() + 4000) : null)) }
  return <GlassPanel className="flex w-full max-w-md flex-col gap-4 p-4"><GlassToaster /><GlassTabs aria-label="Time" value={time} onValueChange={(t) => { setTime(t) }} options={[{ value: '17', label: '17:00' }, { value: '20', label: '20:00' }]} />
    <GlassNumberInput aria-label="How many" min={1} max={4} value={n} onValueChange={(v) => { setN(v); setSeats((s) => s.slice(0, v ?? 1)) }} />
    <GlassSeatPicker aria-label="Seats" name="seat" max={n ?? 1} rows={ROWS} taken={taken[time]} value={seats} onValueChange={pick} />
    {until && <GlassNumberTicker until={until} units={['minutes', 'seconds']} size="sm" onEnd={() => { log('end'); setSeats([]); setUntil(null); toast('Your seats are free again') }} />}
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger disabled={!seats.length}>Take {seats.length}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Your ticket</GlassSheetTitle><GlassSheetBody><GlassTicket title="Tides" details={[{ label: 'Seat', value: seats.join(', ') }]} number="N1" /><GlassButton onClick={() => { setTaken((t) => ({ ...t, [time]: [...t[time], ...seats] })); setSeats([]); setUntil(null); setOpen(false) }}>Pay</GlassButton></GlassSheetBody></GlassSheetContent></GlassSheet>
    <button onClick={() => setTaken((t) => ({ ...t, [time]: [...t[time], seats[0]] }))}>somebody</button><p data-s="">{seats.join()}</p></GlassPanel>
}
function useBelt() { const [stream, setStream] = useState<MediaStream>(); useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }); const g = c.getContext('2d')!; let i = 0; const t = setInterval(() => { g.fillStyle = i++ % 2 ? '#567' : '#576'; g.fillRect(0, 0, 640, 480) }, 60); setStream(c.captureStream()); return () => clearInterval(t) }, []); return stream }
const reader: GlassBarcodeDetector = { detect: async () => { const c = (window as any).code; return c ? [{ rawValue: c, format: 'ean_13', boundingBox: { x: 200, y: 180, width: 240, height: 80 } as any }] : [] } }
const GOODS: Record<string, { title: string; price: number }> = { 111: { title: 'Tea', price: 4 }, 222: { title: 'Oil', price: 9 } }
/** A till one holds oneself: the scanner fills the cart, a dialog scans one coupon and shuts, its tickets at the door. */
export function Till() {
  const stream = useBelt(); const [cart, setCart] = useState<Record<string, number>>({}); const [on, setOn] = useState(false); const [one, setOne] = useState(false); const [code, setCode] = useState('')
  const add = (v: string) => { log('scan', v); if (!GOODS[v]) return void toast(`Nothing has the code ${v}`); setCart((c) => ({ ...c, [v]: Math.min(5, (c[v] ?? 0) + 1) })); toast(`${GOODS[v].title} added`, { action: { label: 'Undo', onAction: () => setCart((c) => ({ ...c, [v]: c[v] - 1 })) } }) }
  return <div className="flex w-full max-w-md flex-col gap-3 p-3"><GlassToaster /><GlassBarcodeScanner continuous active={on} onActiveChange={(a) => { log('active', a); setOn(a) }} stream={stream} detector={reader} onScan={({ value }) => add(value)} onProblem={(p) => log('problem', p)} />
    <GlassShoppingCart items={Object.entries(cart).filter(([, q]) => q > 0).map(([id, quantity]) => ({ id, ...GOODS[id], quantity, max: 5 }))} onQuantityChange={(id, q) => setCart((c) => ({ ...c, [id]: q }))} onRemove={(id) => setCart(({ [id]: _, ...c }) => c)} onCheckout={async () => { setOn(false); await wait(300); setCart({}) }} />
    <GlassDialog open={one} onOpenChange={setOne}><GlassDialogTrigger>Coupon</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Scan a coupon</GlassDialogTitle><GlassBarcodeScanner defaultActive stream={stream} detector={reader} onScan={({ value }) => { log('coupon', value); setCode(value); setOne(false) }} /></GlassDialogContent></GlassDialog><p data-code="">{code}</p></div>
}
/** A quiz in tabs with a clock on it, and the same poll in a sheet. */
export function Quiz() {
  const Q = useMemo(() => [{ id: 'q1', q: 'Where?', o: ['Lake', 'Park'] }, { id: 'q2', q: 'When?', o: ['Lake', 'Friday', 'Sunday'] }], []); const [at, setAt] = useState('q1'); const [votes, setVotes] = useState<Record<string, string>>({}); const [over, setOver] = useState(false); const [until, setUntil] = useState<number | null>(null)
  const q = Q.find((x) => x.id === at)!; const poll = <GlassPoll question={q.q} ended={over} options={q.o.map((l, i) => ({ value: l, label: l, votes: i + 2 }))} value={votes[at] ?? null} onValueChange={(v) => { log('vote', at, v); setVotes((s) => ({ ...s, [at]: v })) }} note={until && !over ? <GlassNumberTicker until={until} units={['seconds']} onEnd={() => { log('over'); setOver(true) }} /> : 'open'} />
  return <div className="flex w-full max-w-sm flex-col gap-3 p-3"><GlassTabs aria-label="Question" value={at} onValueChange={setAt} options={Q.map((x) => ({ value: x.id, label: x.q }))} />{poll}
    <GlassButton onClick={() => { setOver(false); setUntil(Date.now() + 2500) }}>Clock</GlassButton><GlassButton onClick={() => setVotes({})}>Take back</GlassButton><GlassSheet><GlassSheetTrigger>In a sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Vote</GlassSheetTitle><GlassSheetBody>{poll}</GlassSheetBody></GlassSheetContent></GlassSheet></div>
}
const PRE = { warm: { x: 2, y: 8 }, cold: { x: 9, y: 3 } }
/** A sound by feel: presets beside the pad, the pad on the back of a card, and three of them in a carousel. */
export function Sound() {
  const [v, setV] = useState({ x: 2, y: 8 }); const [flip, setFlip] = useState(false); const pre = (Object.keys(PRE) as (keyof typeof PRE)[]).find((k) => PRE[k].x === v.x && PRE[k].y === v.y) ?? null
  const pad = (n: string) => <GlassXYPad aria-label={n} className="h-44 w-full" x={{ label: 'Cut', max: 10 }} y={{ label: 'Echo', max: 10 }} value={v} onValueChange={(x) => { log(n, x.x, x.y); setV(x) }} onValueCommit={(x) => log('commit', x.x, x.y)} />
  return <div className="flex w-full max-w-md flex-col gap-4 p-3"><GlassToggleGroup aria-label="Preset" value={pre} onValueChange={(k) => k && setV(PRE[k as 'warm'])}><GlassToggleGroupItem value="warm">Warm</GlassToggleGroupItem><GlassToggleGroupItem value="cold">Cold</GlassToggleGroupItem></GlassToggleGroup>{pad('One')}
    <GlassFlipCard className="h-80 w-full" pressable={false} flipped={flip} onFlippedChange={setFlip} front={<div className="p-4">Front</div>} back={<div className="p-4">{pad('Back')}</div>} />
    <GlassCarousel aria-label="Pads" slideSize="260px"><GlassCarouselSlides>{['a', 'b', 'c'].map((n) => <GlassCarouselItem key={n}><div className="p-2">{pad('Slide ' + n)}<p className="py-4">Pad {n}</p></div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel><p data-v="">{v.x},{v.y}</p></div>
}
