import { useEffect, useRef, useState } from 'react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMap, type GlassMapHandle, type GlassMapPlace } from '@/components/liquid-glass/glass-map'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassActivityFeed } from '@/components/liquid-glass/glass-activity-feed'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const rows = Array.from({ length: 14 }, (_, i) => ({ label: String(i + 1), gap: i === 3, seats: ['A', 'B', 'C', null, 'D', 'E', 'F'].map((c) => (c ? { id: `${i + 1}${c}`, tier: i < 3 ? 'front' : i === 3 ? 'legs' : 'plain', detail: c === 'A' || c === 'F' ? 'Window' : undefined } : null)) }))
const tiers = [{ id: 'front', label: 'Front', price: '$48', tone: 'blue' as const }, { id: 'legs', label: 'More room', price: '$24', tone: 'green' as const }, { id: 'plain', label: 'Standard', price: 'Free', tone: 'neutral' as const }]
const cost = (s?: string) => { const n = parseInt(s ?? '9'); return n < 4 ? 48 : n === 4 ? 24 : 0 }
const spots: GlassMapPlace[] = [
  { id: 'b22', label: 'Gate B22', lat: 38.2027, lng: -32.982, detail: '9 minutes on foot' }, { id: 'c4', label: 'Gate C4', lat: 38.2218, lng: -33.02, detail: '16 minutes on foot', color: '#8e4ec6' },
  { id: 'sec', label: 'Security', lat: 38.1946, lng: -33.0023, detail: 'Wait: 12 minutes' }, { id: 'lounge', label: 'Lounge', lat: 38.196, lng: -33.0, detail: 'Until 22:00' }, { id: 'bags', label: 'Bag drop', lat: 38.186, lng: -33.012, detail: 'Closes at 17:20' }]
const legs = { b22: [[38.1946, -33.0023], [38.199, -32.995], [38.2027, -32.982]], c4: [[38.1946, -33.0023], [38.21, -33.01], [38.2218, -33.02]] } as const
let fails = 1
type Trip = { code: string; name: string; seat: string | null; gate: 'b22' | 'c4'; status: 'valid' | 'used' | 'expired' | 'cancelled' }
export function Air() {
  const [tab, setTab] = useState<'trip' | 'map' | 'news' | 'bags'>('trip'), [trip, setTrip] = useState<Trip | null>(null), [seats, setSeats] = useState<string[]>([]), [open, setOpen] = useState(false), [taken, setTaken] = useState<string[]>([]), [paid, setPaid] = useState<{ seat: string; sum: number }[]>([]), [slip, setSlip] = useState(false), [at, setAt] = useState<string | null>(null), [night, setNight] = useState(document.documentElement.dataset.theme === 'dark')
  const [news, setNews] = useState<any[]>([{ id: '2', people: [{ name: 'Gate desk' }], action: 'opened the bag drop', time: Date.now() - 40 * 60e3 }, { id: '1', people: [{ name: 'Lumen Air' }], action: 'wrote: the flight is on time', time: Date.now() - 26 * 3600e3 }]), n = useRef(3), map = useRef<GlassMapHandle>(null)
  useEffect(() => { document.documentElement.dataset.theme = night ? 'dark' : 'light' }, [night])
  const tell = (action: string, who = 'You', mine = true) => setNews((e) => [{ id: String(n.current++), people: [{ name: who }], action, time: Date.now(), mine, unread: !mine }, ...e])
  const pick = async () => { setOpen(true); setSeats(trip!.seat ? [trip!.seat] : []); setTaken([]); await wait(500); setTaken(['1A', '1B', '2D', '4A', '5C', '5D', '7F', '8B', '9A', '9B', '9C']) }
  const keep = async () => { const seat = seats[0]; await wait(500); if (fails-- > 0) { setTaken((t) => [...t, seat]); toast(`${seat} was just taken`, { tone: 'error' } as any); return } setTrip((t) => ({ ...t!, seat })); if (cost(seat)) setPaid((p) => [...p, { seat, sum: cost(seat) }]); tell(`moved to seat ${seat}`); setOpen(false); toast(`Seat ${seat} is yours`, { action: { label: 'Receipt', onAction: () => setSlip(true) } }) }
  W.gate = () => { setTrip((t) => ({ ...t!, gate: 'c4' })); setAt('c4'); tell('moved your flight to Gate C4', 'Gate desk', false) }; W.setTrip = setTrip
  return <div className="min-h-screen bg-[#eef1f5] text-neutral-900 dark:bg-[#17191d] dark:text-white">
    <GlassScrollProgress />
    <header className="mx-auto flex max-w-3xl items-center gap-3 p-4"><h1 className="me-auto text-xl font-semibold">Lumen Air</h1><Switch label="Night" checked={night} onChange={setNight} /></header>
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 -translate-x-1/2" items={[{ value: 'trip', label: 'Trip', icon: <Glyph name="check" /> }, { value: 'map', label: 'Map', icon: <Glyph name="search" /> }, { value: 'news', label: 'News', icon: <Glyph name="plus" /> }, { value: 'bags', label: 'Bags', icon: <Glyph name="minus" /> }]}>
      <GlassTabBarPanel value="trip"><main className="mx-auto grid max-w-3xl grid-cols-1 gap-4 p-4 pb-32">
        {!trip ? <GlassPanel className="p-5"><GlassForm onSubmit={async (v: any) => { log('find', JSON.stringify(v)); await wait(500); if (v.code !== 'QK7LMP') return { code: 'We have no such booking.' }; setTrip({ code: v.code, name: v.name, seat: null, gate: 'b22', status: 'valid' }) }}>
          <GlassField name="code"><GlassFieldLabel>Booking code</GlassFieldLabel><GlassMaskedInput mask="***-***" uppercase required className="w-full" /><GlassFieldError match="valueMissing">Six signs, on your mail.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
          <GlassField name="name"><GlassFieldLabel>Family name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Your name, please.</GlassFieldError></GlassField>
          <GlassField name="miles"><GlassFieldLabel>Miles number</GlassFieldLabel><GlassMaskedInput mask={['LA ### ###', 'LA ### ### ##']} className="w-full" /></GlassField>
          <GlassFormMessage /><GlassFormSubmit pendingLabel="Looking">Find my trip</GlassFormSubmit></GlassForm></GlassPanel>
          : <><GlassTicket title="Porto to Oslo" description="Lumen Air 418" status={trip.status} code={trip.seat ? `https://lumen.example/b/${trip.code}/${trip.seat}` : undefined} number={trip.seat ? `LA-418-${trip.seat}` : undefined} details={[{ label: 'Name', value: trip.name }, { label: 'Boards', value: '17:40' }, { label: 'Gate', value: trip.gate.toUpperCase() }, { label: 'Seat', value: trip.seat ?? 'None yet' }]}>
            {trip.status === 'valid' && <div className="flex flex-wrap gap-2"><GlassSoftButton onClick={pick}>{trip.seat ? 'Another seat' : 'Choose a seat'}</GlassSoftButton><GlassSoftButton onClick={() => { setAt(trip.gate); setTab('map') }}>Way to the gate</GlassSoftButton></div>}</GlassTicket>
            {paid.length > 0 && <GlassSoftButton onClick={() => setSlip(true)}>Receipt</GlassSoftButton>}</>}
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="map"><main className="mx-auto grid max-w-3xl grid-cols-1 gap-4 p-4 pb-32"><GlassMap ref={map} aria-label="The airport" className="h-96" minZoom={11} places={spots} selected={at} onSelectedChange={(v) => { log('at', v); setAt(v) }} shapes={trip ? [{ points: legs[trip.gate] as any, kind: 'line', color: '#0088ff', width: 5, label: 'Your way' }] : []} actions={<GlassButtonGroupItem aria-label="All places" onClick={() => map.current?.fit()}><Glyph name="search" /></GlassButtonGroupItem>} />
        <GlassItemGroup aria-label="Places">{spots.map((s) => <GlassItem key={s.id} title={s.label} description={s.detail} selected={at === s.id} onClick={() => setAt(s.id!)} />)}</GlassItemGroup></main></GlassTabBarPanel>
      <GlassTabBarPanel value="news"><main className="mx-auto max-w-3xl p-4 pb-32"><GlassActivityFeed aria-label="News" hold={!news[0]?.mine} items={news} /></main></GlassTabBarPanel>
      <GlassTabBarPanel value="bags"><main className="mx-auto grid max-w-2xl gap-4 p-4 pb-32 text-[17px] leading-7">{Array.from({ length: 12 }, (_, i) => <section key={i}><h2 className="font-semibold">{i + 1}. {['Hand bags', 'Liquids', 'Batteries', 'Skis'][i % 4]}</h2><p>One bag of 55 by 40 by 23 cm goes with you into the cabin and one small bag under the seat before you. What is larger goes to the hold, and the desk takes it until forty minutes before you leave.</p></section>)}</main></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Choose a seat</GlassSheetTitle><GlassSheetBody><GlassSeatPicker aria-label="Seats" className="mx-auto" rows={rows} tiers={tiers} taken={taken} max={1} stage="Front" value={seats} onValueChange={(v) => { log('seats', v); setSeats(v) }} /></GlassSheetBody><GlassSheetFooter><GlassSoftButton onClick={() => setOpen(false)}>Not now</GlassSoftButton><GlassSoftButton variant="solid" disabled={!seats.length || seats[0] === trip?.seat} onClick={keep}>{seats[0] ? `Take ${seats[0]}${cost(seats[0]) ? `, $${cost(seats[0])}` : ''}` : 'Take it'}</GlassSoftButton></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassDialog open={slip} onOpenChange={setSlip}><GlassDialogContent><GlassDialogTitle>Receipt</GlassDialogTitle><GlassReceipt variant="bare" className="w-full" title="Lumen Air" details={[{ label: 'Booking', value: trip?.code ?? '', copy: true }]} items={paid.map((p, i) => ({ id: `${p.seat}-${i}`, title: `Seat ${p.seat}`, description: 'Porto to Oslo', price: p.sum }))} adjustments={paid.length > 1 ? [{ label: 'Given back', amount: -paid.slice(0, -1).reduce((s, p) => s + p.sum, 0) }] : []} payments={[{ label: 'Visa ending 4242', amount: paid.at(-1)?.sum ?? 0 }]}>Have a good flight.</GlassReceipt></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
