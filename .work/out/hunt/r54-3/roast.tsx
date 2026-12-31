// A coffee roastery's phone and desk: the price of green coffee, sacks scanned at the door, the blends, a tasting to book.
import { useEffect, useRef, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ChartLineIcon, Coffee01Icon, ShoppingCart01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassCandlestickChart } from '@/components/liquid-glass/glass-candlestick-chart'
import { GlassBarcodeScanner, type GlassBarcodeDetector } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
type Row = { day: string; open: number; high: number; low: number; close: number }
const walk = (n: number, step: number): Row[] => {
  let at = 212
  return Array.from({ length: n }, (_, i) => {
    const open = at, close = +(open + 6 * Math.sin(i * 1.7) + 3 * Math.cos(i * 0.6)).toFixed(2)
    at = close
    return { day: new Date(Date.UTC(2026, 9, 1 + i * step)).toISOString().slice(0, 10), open, close, high: Math.max(open, close) + 2 + (i % 3), low: Math.min(open, close) - 2 - (i % 4) }
  })
}
const SACKS: Record<string, { name: string; land: string; kilos: number }> = { '4006381333931': { name: 'Yirgacheffe', land: 'Ethiopia', kilos: 60 }, '5901234123457': { name: 'Huila', land: 'Colombia', kilos: 70 }, '9780201379624': { name: 'Sidamo', land: 'Ethiopia', kilos: 60 } }
const w = () => (typeof window === 'undefined' ? {} : window) as unknown as { codes?: string[] }
/** This app's own reader; the pictures are drawn, no camera is opened. */
const reader: GlassBarcodeDetector = { detect: async () => (w().codes ?? []).map((rawValue) => ({ rawValue, format: 'ean_13', boundingBox: { x: 200, y: 180, width: 220, height: 90 } })) }
function useRoom(on: boolean) {
  const [stream, set] = useState<MediaStream>()
  const ctx = useRef<CanvasRenderingContext2D>(null)
  useEffect(() => { const c = Object.assign(document.createElement('canvas'), { width: 640, height: 480 }); ctx.current = c.getContext('2d'); set(c.captureStream(20)) }, [])
  useEffect(() => {
    if (!on) return
    let n = 0
    const t = setInterval(() => { const c = ctx.current!; c.fillStyle = `hsl(30 20% ${40 + (n++ % 4)}%)`; c.fillRect(0, 0, 640, 480); if (w().codes?.length) { c.fillStyle = '#fff'; c.fillRect(180, 160, 260, 130); c.fillStyle = '#111'; for (let i = 0; i < 40; i++) if ((i * 7) % 3) c.fillRect(200 + i * 5.5, 180, 4, 90) } }, 50)
    return () => clearInterval(t)
  }, [on])
  return stream
}
const TABS = [
  { value: 'price', label: 'Price', icon: <HugeiconsIcon icon={ChartLineIcon} /> },
  { value: 'stock', label: 'Stock', icon: <HugeiconsIcon icon={ShoppingCart01Icon} /> },
  { value: 'blends', label: 'Blends', icon: <HugeiconsIcon icon={Coffee01Icon} /> },
  { value: 'visit', label: 'Tasting', icon: <HugeiconsIcon icon={UserIcon} /> },
] as const
type Order = { kilos: number; price: number }

export function App() {
  const [tab, setTab] = useState<(typeof TABS)[number]['value']>('price')
  const [stock, setStock] = useState([{ name: 'Yirgacheffe', land: 'Ethiopia', kilos: 180 }, { name: 'Huila', land: 'Colombia', kilos: 420 }, { name: 'Cerrado', land: 'Brazil', kilos: 600 }, { name: 'Santos', land: 'Brazil', kilos: 240 }])
  const [news, setNews] = useToastNotifications()
  const add = (name: string, land: string, kilos: number) => setStock((all) => (all.some((s) => s.name === name) ? all.map((s) => (s.name === name ? { ...s, kilos: s.kilos + kilos } : s)) : [...all, { name, land, kilos }]))
  return (
    <div className="min-h-screen bg-stage text-neutral-900 dark:text-white">
      <GlassTabBar items={TABS} value={tab} onValueChange={setTab} aria-label="Ember" className="fixed inset-x-0 bottom-4 z-10 mx-auto">
        <header className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 pt-4">
          <h1 className="text-[28px] leading-9 font-semibold">{TABS.find((t) => t.value === tab)!.label}</h1>
          <span className="flex items-center gap-3"><GlassSoftButton onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Theme</GlassSoftButton><GlassNotificationBell items={news} onItemsChange={setNews} /></span>
        </header>
        <main className="mx-auto max-w-3xl px-4 pt-4 pb-32">
          <GlassTabBarPanel value="price"><Price onOrder={(o) => add('Santos', 'Brazil', o.kilos)} /></GlassTabBarPanel>
          <GlassTabBarPanel value="stock"><Stock stock={stock} add={add} seen={tab === 'stock'} /></GlassTabBarPanel>
          <GlassTabBarPanel value="blends"><Blends /></GlassTabBarPanel>
          <GlassTabBarPanel value="visit"><Visit /></GlassTabBarPanel>
        </main>
      </GlassTabBar>
      <GlassToaster side="top" />
    </div>
  )
}

const money = { style: 'currency', currency: 'USD' } as const
function Price({ onOrder }: { onOrder: (o: Order) => void }) {
  const [by, setBy] = useState('days')
  const [rows, setRows] = useState<Row[]>([])
  const [active, setActive] = useState<number | null>(null)
  const [limit, setLimit] = useState<{ day: string; price: number } | null>(null)
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<'ask' | 'pending' | 'error' | 'done'>('ask')
  const [order, setOrder] = useState<Order>({ kilos: 60, price: 0 })
  const tries = useRef(0)
  useEffect(() => { let gone = false; void later(700).then(() => !gone && setRows(by === 'days' ? walk(30, 1) : walk(12, 7))); return () => { gone = true } }, [by])
  // A new day begins, and its price goes on.
  const tick = () => setRows((r) => { const l = r.at(-1)!; return [...r.slice(0, -1), { ...l, close: +(l.close + 5).toFixed(2), high: Math.max(l.high, l.close + 5) }] })
  const last = rows.at(-1)
  const send = async (o: Order) => { setOrder(o); setState('pending'); await later(1200); if (tries.current++ === 0) return setState('error'); setState('done'); onOrder(o) }
  return (
    <>
      <GlassPanel className="p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[17px] leading-6 font-semibold">Santos, a bag</h2>
          <GlassTabs aria-label="By" size="sm" value={by} onValueChange={setBy} options={[{ value: 'days', label: 'Days' }, { value: 'weeks', label: 'Weeks' }]} />
        </div>
        <div onClick={() => active !== null && rows[active] && setLimit({ day: rows[active].day, price: rows[active].low })}>
          <GlassCandlestickChart aria-label="Santos, price" data={rows} x="day" xLabel="Day" format={money} active={active} onActiveChange={setActive} empty="The prices are on their way">
            {({ y, left, right }) => limit && <line x1={left} x2={right} y1={y(limit.price)} y2={y(limit.price)} stroke="currentColor" strokeDasharray="4 4" />}
          </GlassCandlestickChart>
        </div>
      </GlassPanel>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p data-limit="" className="min-w-0 flex-1 text-sm">{limit ? `Buy at $${limit.price.toFixed(2)}, the lowest of ${limit.day}` : 'Press a day to buy at its lowest price.'}</p>
        <GlassSoftButton onClick={tick}>Next trade</GlassSoftButton>
        <GlassButton material="tinted" className="bg-[#0088ff] text-white" disabled={!last} onClick={() => setOpen(true)}>Buy</GlassButton>
      </div>
      <GlassSheet open={open} onOpenChange={(o) => { setOpen(o); if (!o) setTimeout(() => setState('ask'), 400) }}>
        <GlassSheetContent>
          {state === 'ask' ? (
            <>
              <GlassSheetTitle>Buy Santos</GlassSheetTitle>
              <GlassSheetDescription>At ${(limit?.price ?? last?.close ?? 0).toFixed(2)} a bag.</GlassSheetDescription>
              <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); void send({ kilos: Number(new FormData(e.currentTarget).get('kilos')), price: limit?.price ?? last!.close }) }}>
                <GlassNumberInput aria-label="Kilos" name="kilos" defaultValue={order.kilos} min={10} step={10} />
                <GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSoftButton size="xl" variant="solid" type="submit">Buy</GlassSoftButton></GlassSheetFooter>
              </form>
            </>
          ) : (
            <GlassResultPage size="md" autoFocus kind={state} title={state === 'pending' ? 'Asking the exchange' : state === 'done' ? `${order.kilos} kilos are yours` : 'The exchange did not answer'}
              actions={state === 'pending' ? null : state === 'done' ? <GlassResultPageAction onClick={() => setOpen(false)}>Good</GlassResultPageAction> : <><GlassResultPageAction onClick={() => void send(order)}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setState('ask')}>Change it</GlassResultPageAction></>}>
              {state === 'error' ? 'Nothing was bought.' : state === 'done' ? 'They come on Thursday.' : undefined}
            </GlassResultPage>
          )}
        </GlassSheetContent>
      </GlassSheet>
    </>
  )
}

function Stock({ stock, add, seen }: { stock: { name: string; land: string; kilos: number }[]; add: (n: string, l: string, k: number) => void; seen: boolean }) {
  const [on, setOn] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const stream = useRoom(on)
  const lands = [...new Set(stock.map((s) => s.land))].map((label) => ({ label, children: stock.filter((s) => s.land === label).map((s) => ({ label: s.name, value: s.kilos })) }))
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <GlassBarcodeScanner continuous active={on && seen} onActiveChange={setOn} stream={stream} detector={reader} formats={['ean_13']} onScan={({ value }) => {
        const s = SACKS[value]
        if (!s) return void toast.error('Not one of ours', { description: value })
        add(s.name, s.land, s.kilos)
        toast.success(`${s.name}, ${s.kilos} kg`, { action: { label: 'Undo', onAction: () => add(s.name, s.land, -s.kilos) } })
      }} />
      <GlassPanel className="p-4">
        <h2 className="mb-3 text-[17px] leading-6 font-semibold">{stock.reduce((a, s) => a + s.kilos, 0)} kg in the house</h2>
        <GlassTreemap aria-label="Stock" data={lands} valueLabel="Kilos" height={280} active={active} onActiveChange={setActive} />
      </GlassPanel>
    </div>
  )
}

const BLENDS = [{ id: 'dawn', name: 'Dawn', likes: 41, colour: '#b45309' }, { id: 'noon', name: 'Noon', likes: 999, colour: '#be123c' }, { id: 'dusk', name: 'Dusk', likes: 0, colour: '#4338ca' }]
function Blends() {
  const [taste, setTaste] = useState<Record<string, { x: number; y: number }>>({ dawn: { x: 70, y: 40 }, noon: { x: 40, y: 70 }, dusk: { x: 20, y: 90 } })
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-5 sm:grid-cols-2">
        {BLENDS.map((b) => (
          <li key={b.id} className="relative isolate">
            <span aria-hidden className="absolute inset-6 -z-10 rounded-full" style={{ background: b.colour }} />
            <GlassFlipCard aria-label={b.name} pressable={false} toggleLabel={`Taste of ${b.name}`} className="w-full p-5"
              front={<div className="flex h-full flex-col justify-between gap-8"><div className="pe-10"><h2 className="text-[17px] leading-6 font-semibold">{b.name}</h2><p className="text-sm opacity-70">{taste[b.id].x > 50 ? 'Bright' : 'Mild'}, {taste[b.id].y > 50 ? 'full' : 'light'}</p></div><GlassLikeButton variant="soft" className="self-start" label={`Like ${b.name}`} count={b.likes} onPressedChange={async () => { await later(400); if (b.id === 'dusk') throw new Error('off') }} onPressError={() => toast.error('Not liked', { description: 'You are offline.' })} /></div>}
              back={<div className="pe-8"><GlassXYPad aria-label={`Taste of ${b.name}`} value={taste[b.id]} onValueChange={(v) => setTaste((t) => ({ ...t, [b.id]: v }))} x={{ label: 'Acid' }} y={{ label: 'Body' }} className="w-full" /></div>} />
          </li>
        ))}
      </ul>
      <GlassPanel className="p-4"><GlassFlowDiagram orientation="horizontal" aria-label="From sack to cup" data={[{ from: 'Sack', to: 'Roast' }, { from: 'Roast', to: 'Cupping' }, { from: 'Cupping', to: 'Pack', label: 'Good' }, { from: 'Cupping', to: 'Roast', label: 'Again' }, { from: 'Pack', to: 'Shop' }]} /></GlassPanel>
    </div>
  )
}

const SLOTS = ['2026-10-15', '2026-10-16', '2026-10-17', '2026-10-22', '2026-11-05'].flatMap((d, i) => ['10:00', '15:00', '18:30'].map((h, k) => ({ value: `${d}T${h}`, label: `${h}, ${(i + k) % 4} places left`, disabled: (i + k) % 4 === 0 })))
function Visit() {
  const [at, setAt] = useState<string | null>(null)
  const [booked, setBooked] = useState<string | null>(null)
  if (booked) return <GlassResultPage autoFocus title="We put the kettle on" level={2} actions={<GlassResultPageAction variant="quiet" onClick={() => setBooked(null)}>Another hour</GlassResultPageAction>}>{booked.replace('T', ' at ')}</GlassResultPage>
  return (
    <GlassForm summary="Not yet" onSubmit={async ({ at }: { at: string }) => { await later(600); if (at.endsWith('18:30')) return { at: 'That one filled up.' }; setBooked(at) }}>
      <GlassField name="at"><GlassFieldLabel>A tasting for two</GlassFieldLabel><GlassBookingSlots required slots={SLOTS} value={at} onValueChange={setAt} today="2026-10-13" className="w-full" /><GlassFieldError match="valueMissing">Choose an hour.</GlassFieldError></GlassField>
      <GlassFormSubmit>Book</GlassFormSubmit>
    </GlassForm>
  )
}
