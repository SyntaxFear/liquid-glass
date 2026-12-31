import { useEffect, useMemo, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassMap } from '@/components/liquid-glass/glass-map'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const MIN = 60_000
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="${c}" d="M0 0h200v200H0z"/><circle cx="100" cy="110" r="56" fill="#fff8"/></svg>`)}`
const ROOMS = [{ id: 'ships', label: 'Ships', lat: 10.001, lng: 20.001, detail: '20 minutes', min: 20 }, { id: 'maps', label: 'Old maps', lat: 10.001, lng: 20.004, detail: '15 minutes', min: 15 }, { id: 'whale', label: 'The whale', lat: 9.999, lng: 20.004, detail: '30 minutes', min: 30 }, { id: 'nets', label: 'Nets', lat: 9.999, lng: 20.001, detail: '10 minutes', min: 10 }]
const WALLS: any[] = [{ label: 'The house', kind: 'area', color: '#8899aa', points: [[10.002, 20], [10.002, 20.005], [9.998, 20.005], [9.998, 20]] }]
const GOODS = [{ id: 'mug', name: 'Whale mug', price: 14, was: 18, c: '#7fb3d5' }, { id: 'print', name: 'Sea chart, printed on heavy paper', price: 32.5, c: '#d5c27f' }, { id: 'rope', name: 'Rope knots', price: 9, c: '#a2d57f', gone: true }]
const page = (from: number) => Array.from({ length: 20 }, (_, i) => ({ id: from + i, name: `Object ${from + i + 1}`, room: ROOMS[(from + i) % 4].id }))
const DATA = Array.from({ length: 90 }, (_, i) => ({ date: new Date(Date.UTC(2026, 9, 1 + i)).toISOString().slice(0, 10), value: (i * 37) % 200 }))
type T = { id: string; name: string; kind: string; status: 'valid' | 'used' | 'expired' | 'cancelled' }
export function App() {
  const [tab, setTab] = useState('home'), [done, setDone] = useState<string[]>([]), [hidden, setHidden] = useState(false)
  const [room, setRoom] = useState<string | null>(null), [seen, setSeen] = useState<string[]>([]), [time, setTime] = useState<number | null>(60 * MIN)
  const [tickets, setTickets] = useState<T[]>([]), [booking, setBooking] = useState(false), [guide, setGuide] = useState<{ value: number; charging: boolean } | null>(null)
  const [cart, setCart] = useState<Record<string, number>>({}), [open, setOpen] = useState(false), [off, setOff] = useState(false), [size, setSize] = useState('small')
  const [things, setThings] = useState(() => page(0)), [tries, setTries] = useState(0), [crowd, setCrowd] = useState<number | null>(null)
  useEffect(() => { void wait(1200).then(() => { setGuide({ value: 18, charging: false }); setCrowd(72) }) }, [])
  const finish = (id: string) => setDone((d) => (d.includes(id) ? d : [...d, id]))
  const plan = useMemo(() => { let left = (time ?? 0) / MIN; return ROOMS.filter((r) => { if (r.min > left) return false; left -= r.min; return true }) }, [time])
  const price = (g: any) => (g.id === 'print' && size === 'large' ? 48 : g.price)
  const sum = Object.entries(cart).reduce((a, [id, n]) => a + n * price(GOODS.find((g) => g.id === id)!), 0) * (off ? 0.8 : 1)
  const go = (id: string) => { setTab('rooms'); setRoom(id) }
  ;(window as any).st = { done, room, cart, sum, tickets, time, seen }
  return (
    <div className="min-h-dvh pb-24 text-neutral-900 dark:text-white"><GlassToaster side="bottom" />
      <GlassNavbar><GlassNavbarBrand href="#">Sea House</GlassNavbarBrand><GlassNavbarActions>{guide && <GlassBattery value={guide.value} charging={guide.charging} aria-label="Audio guide" />}<GlassSoftButton size="sm" onClick={() => setOpen(true)}>Cart {Object.values(cart).reduce((a, b) => a + b, 0)}</GlassSoftButton><GlassThemeSwitcher compact variant="plain" /></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto grid max-w-4xl grid-cols-1 gap-6 p-4 pt-24">
        <GlassTabs aria-label="Parts" value={tab} onValueChange={setTab} options={[{ value: 'home', label: 'Home' }, { value: 'rooms', label: 'Rooms' }, { value: 'shop', label: 'Shop' }, { value: 'me', label: 'Tickets' }]} />
        {tab === 'home' && <>
          {!hidden && <GlassOnboardingChecklist title="Before you come" doneTitle="Ready for the sea" value={done} onValueChange={setDone} onDismiss={() => setHidden(true)} steps={[
            { value: 'ticket', label: 'Book a ticket', description: 'It is shown at the door.', action: <GlassSoftButton onClick={() => setBooking(true)}>Book</GlassSoftButton> },
            { value: 'guide', label: 'Charge the audio guide', description: guide ? `It has ${guide.value}% left.` : 'Asking it.', action: <GlassSoftButton onClick={() => { setGuide({ value: 100, charging: true }); finish('guide') }}>Charge it</GlassSoftButton> },
            { value: 'time', label: 'Say how long you stay', action: <GlassSoftButton onClick={() => setTab('rooms')}>Choose</GlassSoftButton> },
            { value: 'house', label: 'Read the house rules' }]} />}
          {hidden && <GlassSoftButton className="justify-self-start" onClick={() => setHidden(false)}>Show the list again</GlassSoftButton>}
          <GlassBentoGrid columns={4}>
            <GlassBentoTile across={2} down={2} title={<h3><a href="#whale" className="after:absolute after:inset-0" onClick={(e) => (e.preventDefault(), go('whale'))}>The whale is back</a></h3>} description="Nineteen metres of it, in the great hall." media={<img src={pic('#4a7fa5')} alt="" />} />
            <GlassBentoTile title={<h3>How full</h3>}><GlassGauge className="mx-auto" value={crowd} label="Now" format={(v) => `${v}%`} zones={[{ from: 0, label: 'Calm', tone: 'green' }, { from: 60, label: 'Busy', tone: 'orange' }]} /></GlassBentoTile>
            <GlassBentoTile title={<h3>Audio guide</h3>}><GlassBattery size="lg" value={guide?.value} charging={guide?.charging} label="Yours" className="mx-auto" /></GlassBentoTile>
            <GlassBentoTile across={2} title={<h3>Quiet days</h3>}><GlassHeatmapDays aria-label="Guests by day" data={DATA} /></GlassBentoTile>
            <GlassBentoTile across={4} title={<h3>In the guest book</h3>}><GlassWordCloud aria-label="Guest book" height={200} data={[{ label: 'whale', value: 80 }, { label: 'quiet', value: 40 }, { label: 'cold', value: 22, tone: 'orange' }, { label: 'rope', value: 14 }, { label: 'again', value: 30 }]} /></GlassBentoTile>
          </GlassBentoGrid></>}
        {tab === 'rooms' && <div className="grid grid-cols-1 gap-6 md:grid-cols-[18rem_1fr]">
          <GlassPanel className="grid grid-cols-1 content-start gap-4 p-5"><h2 className="font-semibold">How long do you stay?</h2><GlassDurationPicker aria-label="How long" className="w-full" value={time} step={15} min={15 * MIN} max={240 * MIN} onValueChange={(v) => { setTime(v); finish('time') }} /><p data-plan>{plan.map((r) => r.label).join(', ') || 'Too short for a room'}</p></GlassPanel>
          <div className="grid grid-cols-1 gap-4"><GlassMap aria-label="Plan of the house" places={plan.map((r) => ({ ...r, color: seen.includes(r.id) ? '#34c759' : undefined }))} shapes={WALLS} selected={room} onSelectedChange={setRoom} className="h-96" />
            {room && <GlassSoftButton className="justify-self-start" onClick={() => { setSeen((s) => (s.includes(room) ? s.filter((x) => x !== room) : [...s, room])) }}>{seen.includes(room) ? 'Not seen yet' : 'I have seen it'}</GlassSoftButton>}
            <GlassVirtualList aria-label="Objects" className="h-80" items={things} itemKey={(o) => o.id} onReachEnd={things.length < 60 ? async () => { await wait(700); setTries((t) => t + 1); if (tries === 0) { toast.error('Could not load more'); return } setThings((a) => [...a, ...page(a.length)]) } : undefined}>
              {(o) => <GlassItem title={o.name} meta={ROOMS.find((r) => r.id === o.room)!.label} onClick={() => { setRoom(o.room) }} />}</GlassVirtualList></div></div>}
        {tab === 'shop' && <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">{GOODS.map((g) => <GlassProductCard key={g.id} title={<h3>{g.name}</h3>} media={<img src={pic(g.c)} alt="" />} price={price(g)} originalPrice={g.was} currency="EUR" soldOut={g.gone} rating={4.4} ratingCount={31}
          onAdd={async () => { await wait(700); if (g.id === 'print' && size === 'large') { toast.error('No large ones today'); throw 'x' } setCart((c) => ({ ...c, [g.id]: (c[g.id] ?? 0) + 1 })) }}>{g.id === 'print' && <GlassChipGroup aria-label="Size">{['small', 'large'].map((s) => <GlassChip key={s} pressed={size === s} onPressedChange={() => setSize(s)}>{s}</GlassChip>)}</GlassChipGroup>}</GlassProductCard>)}</div>}
        {tab === 'me' && <div className="grid grid-cols-1 gap-4"><GlassButton className="justify-self-start" onClick={() => setBooking(true)}>Book a ticket</GlassButton>{!tickets.length && <p>No tickets yet</p>}
          {tickets.map((t) => <GlassTicket key={t.id} title={t.kind} description="Sea House, east door" details={[{ label: 'Name', value: t.name }, { label: 'Date', value: '14 Feb' }, { label: 'From', value: '10:00' }]} code={`https://seahouse.example/t/${t.id}`} number={t.id} status={t.status}>
            {t.status === 'valid' && <div className="flex gap-2"><GlassSoftButton onClick={() => setTickets((a) => a.map((x) => (x.id === t.id ? { ...x, status: 'used' } : x)))}>Go in</GlassSoftButton><GlassSoftButton onClick={() => { setTickets((a) => a.map((x) => (x.id === t.id ? { ...x, status: 'cancelled' } : x))); toast('Cancelled', { action: { label: 'Undo', onAction: () => setTickets((a) => a.map((x) => (x.id === t.id ? { ...x, status: 'valid' } : x))) } }) }}>Cancel it</GlassSoftButton></div>}</GlassTicket>)}</div>}
      </main>
      <GlassSheet side="right" open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody className="grid grid-cols-1 content-start gap-4"><ul>{Object.entries(cart).map(([id, n]) => <li key={id}>{n} × {GOODS.find((g) => g.id === id)!.name}</li>)}</ul>
        <GlassCoupon offer="20% off" title="For friends of the house" description="Not on tickets" code="WHALE20" expires="2027-12-31" applied={off} onAppliedChange={setOff} onApply={async () => { await wait(800); return Object.keys(cart).length > 0 }} />
        <GlassCoupon offer="Free tea" title="Last winter" code="TEA" expires="2026-01-31" onApply={() => true} />
        <p data-sum>€{sum.toFixed(2)}</p>{off && <GlassSoftButton onClick={() => setOff(false)}>Take the coupon off</GlassSoftButton>}</GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={booking} onOpenChange={setBooking}><GlassDialogContent><GlassDialogTitle>Book a ticket</GlassDialogTitle><GlassDialogDescription>For 14 February.</GlassDialogDescription>
        <GlassForm className="grid grid-cols-1 gap-4" onSubmit={async (v: any) => { await wait(800); if (v.name === 'Nobody') return { name: 'Say who comes.' }; setTickets((a) => [{ id: `SH-${1000 + a.length}`, name: v.name, kind: v.kind ?? 'Day ticket', status: 'valid' }, ...a]); finish('ticket'); setBooking(false); toast.success('Booked', { action: { label: 'Show', onAction: () => setTab('me') } }) }}>
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required /><GlassFieldError /></GlassField>
          <GlassSelect name="kind" label="Kind" defaultValue="Day ticket" options={['Day ticket', 'Evening with music'].map((k) => ({ value: k, label: k }))} />
          <GlassFormSubmit pendingLabel="Booking">Book it</GlassFormSubmit></GlassForm><GlassDialogClose>Not now</GlassDialogClose></GlassDialogContent></GlassDialog>
    </div>
  )
}
