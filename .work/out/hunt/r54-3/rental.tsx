// A car rental's site: cars, one car with its photos all round and its free hours, the trips, and what to do after a bump.
import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNotificationBell, useToastNotifications } from '@/components/liquid-glass/glass-notification-center'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'

const later = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
const svg = (s: string) => `data:image/svg+xml,${encodeURIComponent(s)}`
const shots = (colour: string) =>
  Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2, w = 120 + 160 * Math.abs(Math.sin(a)), x = 200 - w / 2
    return svg(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect x="${x}" y="130" width="${w}" height="80" rx="24" fill="${colour}"/><rect x="${200 - w / 3.4}" y="85" width="${w / 1.7}" height="60" rx="20" fill="${colour}"/><circle cx="${200 - w / 3.2}" cy="212" r="22" fill="#222"/><circle cx="${200 + w / 3.2}" cy="212" r="22" fill="#222"/><text x="200" y="180" font-size="30" font-family="sans-serif" fill="#fff" text-anchor="middle">${i * 15}</text></svg>`)
  })
const CARS = [
  { id: 'lark', name: 'Lark', kind: 'Two doors, electric', price: 39, likes: 128, colour: '#1e6ef4', facts: 'Goes 280 km on one charge. The boot takes two small suitcases, or one cello.' },
  { id: 'heron', name: 'Heron', kind: 'Estate, diesel', price: 62, likes: 1283, colour: '#0f766e', facts: 'Five seats and a roof rack. Skis go inside.' },
  { id: 'wren', name: 'Wren', kind: 'Camper for two', price: 95, likes: 9, colour: '#b45309', facts: 'A bed, a stove and forty litres of water. No higher than 2.05 m, so most garages let it in.' },
].map((car) => ({ ...car, photos: shots(car.colour) }))
type Car = (typeof CARS)[number]
type Trip = { number: string; car: Car; slot: string; name: string; state: 'booked' | 'taken' }

/** The office: the free hours of a month, after half a second. */
const free = async (month: string) => {
  await later(700)
  const [y, m] = month.split('-').map(Number), out: { value: string; label?: string; disabled?: boolean }[] = []
  for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) {
    const day = `${month}-${String(d).padStart(2, '0')}`, w = new Date(y, m - 1, d).getDay()
    if (w === 0 || day < '2026-10-14') continue
    for (const h of w === 6 ? ['09:00', '10:00'] : ['08:00', '08:30', '09:00', '11:30', '14:00', '17:30']) out.push({ value: `${day}T${h}`, disabled: (d * 7 + Number(h.slice(0, 2))) % 5 === 0 })
  }
  return out
}
const words = (slot: string) => new Date(slot).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })

function CarPage({ car, onBooked, onBack }: { car: Car; onBooked: (t: Trip) => void; onBack: () => void }) {
  const [slots, setSlots] = useState<Awaited<ReturnType<typeof free>>>([])
  const [loading, setLoading] = useState(true)
  const [slot, setSlot] = useState<string | null>(null)
  const [side, setSide] = useState(30)
  const had = useRef(new Set<string>())
  const tries = useRef(0)
  const load = async (month: string) => {
    if (had.current.has(month)) return
    had.current.add(month)
    setLoading(true)
    const more = await free(month)
    setSlots((all) => [...all, ...more])
    setLoading(false)
  }
  useEffect(() => { void load('2026-10') }, [])
  return (
    <>
      <GlassSoftButton onClick={onBack}>All cars</GlassSoftButton>
      <h1 className="mt-3 text-[28px] leading-9 font-semibold">{car.name}</h1>
      <div className="mt-4 grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div>
          <GlassViewer360 alt={`${car.name}, ${car.kind}`} images={car.photos} ratio={4 / 3} value={side} onValueChange={setSide} />
          <div className="mt-3 flex gap-2">
            <GlassSoftButton onClick={() => setSide(0)}>Front</GlassSoftButton>
            <GlassSoftButton onClick={() => setSide(90)}>Side</GlassSoftButton>
            <GlassSoftButton onClick={() => setSide(180)}>Back</GlassSoftButton>
          </div>
        </div>
        <GlassForm
          onSubmit={async ({ slot, name }: { slot: string; name: string }) => {
            await later(900)
            if (tries.current++ === 0) {
              setSlots((all) => all.filter((s) => s.value !== slot))
              return { slot: 'Somebody was quicker. Take another hour.' }
            }
            onBooked({ number: 'KB-4410', car, slot, name, state: 'booked' })
          }}
        >
          <GlassField name="slot">
            <GlassFieldLabel>When you pick it up</GlassFieldLabel>
            <GlassBookingSlots required slots={slots} loading={loading} onMonthChange={load} max="2026-12-31" value={slot} onValueChange={setSlot} today="2026-10-13" className="w-full">
              The clock in Porto.
            </GlassBookingSlots>
            <GlassFieldError match="valueMissing">Choose an hour.</GlassFieldError>
          </GlassField>
          <GlassField name="name">
            <GlassFieldLabel>Name on the licence</GlassFieldLabel>
            <GlassInput required clearable={false} className="w-full" />
            <GlassFieldError match="valueMissing">Write your name.</GlassFieldError>
          </GlassField>
          <div className="flex items-center gap-4">
            <p data-says="" className="min-w-0 text-sm">{slot ? `${words(slot)}, € ${car.price} a day` : 'No hour chosen'}</p>
            <GlassFormSubmit className="ms-auto">Book</GlassFormSubmit>
          </div>
        </GlassForm>
      </div>
    </>
  )
}

const WAYS = [
  { from: 'A bump', to: 'Anyone hurt?' },
  { from: 'Anyone hurt?', to: 'Call 112', label: 'Yes' },
  { from: 'Anyone hurt?', to: 'Does it drive?', label: 'No' },
  { from: 'Call 112', to: 'Stay there' },
  { from: 'Does it drive?', to: 'Take a photo', label: 'Yes' },
  { from: 'Does it drive?', to: 'Tow truck', label: 'No' },
  { from: 'Tow truck', to: 'Take a photo' },
  { from: 'Take a photo', to: 'Tell us' },
]
const ABOUT: Record<string, string> = { 'Tow truck': 'It takes about forty minutes.', 'Take a photo': 'All four corners, and the other car.', 'Tell us': 'By the app, within a day.' }

export function App() {
  const [page, setPage] = useState<'cars' | 'trips' | 'help'>('cars')
  const [car, setCar] = useState<Car | null>(null)
  const [done, setDone] = useState<{ trip: Trip; paid: boolean } | null>(null)
  const [trips, setTrips] = useState<Trip[]>([])
  const [liked, setLiked] = useState<Record<string, boolean>>({ heron: true })
  const [turned, setTurned] = useState<string | null>(null)
  const [scan, setScan] = useState<Trip | null>(null)
  const [step, setStep] = useState<string | null>(null)
  const [kind, setKind] = useState('all')
  const [news, setNews] = useToastNotifications({ defaultItems: [{ id: 'hi', title: 'Welcome', description: 'The first day in October is on us.', group: 'Kolibri', time: '2026-10-12T09:00:00Z' }] })
  const go = (to: typeof page) => { setPage(to); setCar(null); setDone(null) }
  const book = (trip: Trip) => {
    setTrips((all) => [...all, trip])
    setDone({ trip, paid: false })
    void later(1500).then(() => { setDone((d) => d && { ...d, paid: true }); toast.success('Paid', { description: `${trip.car.name}, ${trip.number}` }) })
  }
  const cancel = (trip: Trip) => {
    setTrips((all) => all.filter((t) => t !== trip))
    toast('Trip cancelled', { description: trip.car.name, action: { label: 'Undo', onAction: () => setTrips((all) => [...all, trip]) } })
  }
  return (
    <div className="min-h-screen bg-stage">
      <GlassNavbar>
        <GlassNavbarBrand href="#main">Kolibri</GlassNavbarBrand>
        <GlassNavbarLinks>
          {(['cars', 'trips', 'help'] as const).map((p) => (
            <GlassNavbarLink key={p} href={`#${p}`} current={page === p} onClick={(e) => (e.preventDefault(), go(p))}>{{ cars: 'Cars', trips: 'My trips', help: 'After a bump' }[p]}</GlassNavbarLink>
          ))}
        </GlassNavbarLinks>
        <GlassNavbarActions>
          <GlassNotificationBell variant="plain" size="sm" items={news} onItemsChange={setNews} />
          <GlassSoftButton size="md" onClick={() => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark' }}>Theme</GlassSoftButton>
        </GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto max-w-5xl px-4 pt-8 pb-24 text-neutral-900 dark:text-white">
        {done ? (
          <GlassResultPage
            autoFocus
            kind={done.paid ? 'done' : 'pending'}
            title={done.paid ? `The ${done.trip.car.name} is yours` : 'Waiting for your bank'}
            details={done.paid && (
              <GlassDescriptionList>
                <GlassDescriptionItem label="Booking" copy>{done.trip.number}</GlassDescriptionItem>
                <GlassDescriptionItem label="Pick it up">{words(done.trip.slot)}</GlassDescriptionItem>
                <GlassDescriptionItem label="Name">{done.trip.name}</GlassDescriptionItem>
              </GlassDescriptionList>
            )}
            actions={done.paid && <><GlassResultPageAction onClick={() => go('trips')}>To my trips</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => go('cars')}>More cars</GlassResultPageAction></>}
          >
            {done.paid ? 'Bring your licence. The key hangs in a box with a code on it.' : 'This takes a moment.'}
          </GlassResultPage>
        ) : page === 'cars' && car ? (
          <CarPage car={car} onBack={() => setCar(null)} onBooked={book} />
        ) : page === 'cars' ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="text-[28px] leading-9 font-semibold">Cars in Porto</h1>
              <GlassTabs aria-label="Which" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'liked', label: 'Liked' }]} />
            </div>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CARS.filter((c) => kind === 'all' || liked[c.id]).map((c) => (
                <li key={c.id}>
                  <GlassFlipCard
                    aria-label={c.name}
                    className="h-72 w-full p-5"
                    flipped={turned === c.id}
                    onFlippedChange={(f) => setTurned(f ? c.id : null)}
                    front={
                      <div className="flex h-full flex-col">
                        <h2 className="pe-8 text-[17px] leading-6 font-semibold">{c.name}</h2>
                        <p className="text-sm opacity-70">{c.kind}</p>
                        <img src={c.photos[2]} alt="" className="min-h-0 flex-1 object-contain" />
                        <div className="flex items-center justify-between">
                          <span className="font-medium">€ {c.price} a day</span>
                          <GlassLikeButton variant="soft" label={`Like ${c.name}`} count={c.likes + (liked[c.id] ? 1 : 0)} pressed={!!liked[c.id]} onPressedChange={async (on) => {
                            if (c.id === 'wren') { await later(500); throw new Error('off') }
                            setLiked((l) => ({ ...l, [c.id]: on }))
                          }} />
                        </div>
                      </div>
                    }
                    back={
                      <div className="flex h-full flex-col justify-between">
                        <h2 className="pe-8 text-[17px] leading-6 font-semibold">{c.name}</h2>
                        <p className="text-[15px]">{c.facts}</p>
                        <GlassSoftButton variant="solid" size="lg" onClick={() => setCar(c)}>See when it is free</GlassSoftButton>
                      </div>
                    }
                  />
                </li>
              ))}
            </ul>
            {kind === 'liked' && !Object.values(liked).some(Boolean) && <GlassEmptyState title="Nothing liked yet" />}
          </>
        ) : page === 'trips' ? (
          <>
            <h1 className="text-[28px] leading-9 font-semibold">My trips</h1>
            {!trips.length && <GlassEmptyState title="No trips yet" description="Cars you book stand here." actions={<GlassButton onClick={() => go('cars')}>To the cars</GlassButton>} />}
            <ul className="mt-4 flex flex-col gap-3">
              {trips.map((t) => (
                <li key={t.number}>
                  <GlassPanel className="flex flex-wrap items-center gap-3 p-4">
                    <span className="min-w-0 flex-1"><span className="block font-semibold">{t.car.name}</span><span className="block text-sm opacity-70">{t.state === 'taken' ? 'On the road' : words(t.slot)}</span></span>
                    {t.state === 'booked' && <><GlassSoftButton onClick={() => cancel(t)}>Cancel trip</GlassSoftButton><GlassSoftButton variant="solid" onClick={() => setScan(t)}>Get the key</GlassSoftButton></>}
                  </GlassPanel>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h1 className="text-[28px] leading-9 font-semibold">After a bump</h1>
            <GlassPanel className="mt-4 p-4">
              <GlassFlowDiagram aria-label="After a bump" data={WAYS} active={step} onActiveChange={setStep} nodes={[{ id: 'Call 112', tone: 'red' }, { id: 'Tell us', tone: 'green' }, ...Object.entries(ABOUT).filter(([k]) => k !== 'Tell us').map(([id, description]) => ({ id, description }))]} />
            </GlassPanel>
            <p data-step="" className="mt-3 text-sm">{step ? `You are at: ${step}` : 'Press a step.'}</p>
          </>
        )}
      </main>
      <KeyDialog trip={scan} onClose={() => setScan(null)} onTaken={(t) => setTrips((all) => all.map((x) => (x.number === t.number ? { ...x, state: 'taken' } : x)))} />
      <GlassToaster side="bottom" />
    </div>
  )
}

function KeyDialog({ trip, onClose, onTaken }: { trip: Trip | null; onClose: () => void; onTaken: (t: Trip) => void }) {
  const [state, setState] = useState<'scan' | 'pending' | 'done' | 'error'>('scan')
  const last = useRef(trip)
  if (trip) last.current = trip
  return (
    <GlassDialog open={!!trip} onOpenChange={(open) => { if (!open) { onClose(); setTimeout(() => setState('scan'), 300) } }}>
      <GlassDialogContent>
        <GlassDialogTitle>{state === 'scan' ? 'The code on the box' : last.current?.car.name}</GlassDialogTitle>
        {state === 'scan' ? (
          <>
            <GlassDialogDescription>Hold the camera to it, or type it: BOX-7.</GlassDialogDescription>
            <GlassBarcodeScanner onScan={async ({ value }) => {
              setState('pending')
              await later(900)
              if (value.toUpperCase() === 'BOX-7') { setState('done'); onTaken(last.current!) } else setState('error')
            }} />
            <GlassDialogFooter><GlassDialogClose>Not now</GlassDialogClose></GlassDialogFooter>
          </>
        ) : (
          <GlassResultPage
            size="md"
            autoFocus
            kind={state}
            title={state === 'pending' ? 'Asking the box' : state === 'done' ? 'The box is open' : 'That is another box'}
            actions={state === 'done' ? <GlassResultPageAction onClick={onClose}>Drive off</GlassResultPageAction> : state === 'error' ? <GlassResultPageAction onClick={() => setState('scan')}>Try again</GlassResultPageAction> : null}
          >
            {state === 'done' ? 'Take the key and shut the lid.' : state === 'error' ? 'Nothing was opened.' : undefined}
          </GlassResultPage>
        )}
      </GlassDialogContent>
    </GlassDialog>
  )
}
