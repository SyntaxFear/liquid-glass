import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { useShortcut } from '@ui-sdk/react/shortcuts'

import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker, type GlassIcon } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMap, type GlassMapHandle, type GlassMapTile } from '@/components/liquid-glass/glass-map'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph, type GlyphName } from '@/components/liquid-glass/glass-parts'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'

const w = window as any
w.srv ??= []
let turn = 0
/** The server: 200 to 900 ms, and fails when told. */
const ask = <T,>(what: string, body: unknown, answer: () => T): Promise<T> =>
  new Promise((done, fail) => setTimeout(() => {
    if (w.failNext) { w.failNext = false; w.srv.push([what, 'FAILED']); return fail(new Error('503')) }
    w.srv.push([what, body]); done(answer())
  }, [200, 900, 450][turn++ % 3]))

type House = { id: string; label: string; town: string; lat: number; lng: number; price: number; dogs: boolean; icon: string; score: number | null; change: number; temp: number; sky: 'rain' | 'clear' | 'storm' }
const FIRST: House[] = [
  { id: 'lantern', label: 'Lantern House', town: 'Batumi', lat: 41.6461, lng: 41.6406, price: 84, dogs: true, icon: 'sun', score: 4.9, change: 1, temp: 18, sky: 'rain' },
  { id: 'pier', label: 'Pier House', town: 'Kobuleti', lat: 41.8214, lng: 41.7792, price: 112, dogs: false, icon: 'anchor', score: 4.7, change: -1, temp: 17, sky: 'clear' },
  { id: 'garden', label: 'Tea Garden Rooms', town: 'Chakvi', lat: 41.7236, lng: 41.7311, price: 66, dogs: true, icon: 'leaf', score: 4.7, change: 0, temp: 19, sky: 'clear' },
  { id: 'mill', label: 'The Old Mill at Machakhela', town: 'Khelvachauri', lat: 41.5432, lng: 41.7712, price: 95, dogs: false, icon: 'home', score: 4.2, change: 2, temp: 14, sky: 'storm' },
  { id: 'dune', label: 'Dune Cabin', town: 'Ureki', lat: 41.9958, lng: 41.7747, price: 58, dogs: true, icon: 'tent', score: null, change: 0, temp: 20, sky: 'clear' },
]
type Store = { houses: House[]; keys: Record<string, string>; bookings: { id: string; slot: string; plate: string; zone: string }[]; member: string | null }
const KEY = 'kolkhida'
let store: Store = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') ?? { houses: FIRST, keys: { 'Find a booking': 'mod+k', 'New house': 'alt+n', 'Call the guest': '' }, bookings: [], member: null }
const subs = new Set<() => void>()
const put = (next: Partial<Store>) => { store = { ...store, ...next }; w.store = store; sessionStorage.setItem(KEY, JSON.stringify(store)); subs.forEach((s) => s()) }
w.store = store; w.put = put
const useStore = () => useSyncExternalStore((s) => (subs.add(s), () => void subs.delete(s)), () => store)
const usePath = () => useSyncExternalStore((s) => (addEventListener('hashchange', s), () => removeEventListener('hashchange', s)), () => location.hash.slice(1) || '/')

const svg = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const icon = (name: string, d: string, group: string, keywords: string[] = []): GlassIcon => ({ name, icon: svg(d), group, keywords })
const ICONS: GlassIcon[] = [
  icon('sun', 'M12 4V2m0 20v-2m8-8h2M2 12h2m13.7-5.7 1.4-1.4M4.9 19.1l1.4-1.4m0-11.4L4.9 4.9m14.2 14.2-1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'Nature', ['light']),
  icon('leaf', 'M5 19c0-9 5-14 15-14 0 10-5 15-14 14m-1 1c2-5 5-8 9-10', 'Nature', ['garden', 'tea']),
  icon('wave', 'M2 10c3-4 5-4 8 0s5 4 8 0M2 16c3-4 5-4 8 0s5 4 8 0', 'Nature', ['sea']),
  icon('home', 'M4 11 12 4l8 7v9H4z', 'Places', ['house']),
  icon('tent', 'M12 4 3 20h18zM12 11l-4 9h8z', 'Places', ['camp']),
  icon('anchor', 'M12 8v13M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M5 13c0 5 3 8 7 8s7-3 7-8', 'Places', ['pier', 'sea']),
  icon('key', 'M14 10a4 4 0 1 0-3.5 4L13 16h3v3h4v-4z', 'Things', ['lock']),
]
const drawn = (name: string) => ICONS.find((one) => one.name === name)?.icon

function tile({ z, x, y, dark }: GlassMapTile) {
  const [land, line, sea] = dark ? ['#26282c', '#3a3d44', '#16222e'] : ['#f3f1ec', '#ffffff', '#a9d3ec']
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><rect width="256" height="256" fill="${(x + y) % 3 ? land : sea}"/><path d="M0 128H256M128 0V256" stroke="${line}" stroke-width="6"/><text x="12" y="30" font-size="14" fill="#888">${z}/${x}/${y}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(s)}`
}
const PIC = (a: string, b: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="${a}"/><circle cx="600" cy="140" r="80" fill="#ffd166"/><path d="M0 330C200 260 420 400 800 300V500H0z" fill="${b}"/></svg>`)

function Weather({ house, variant }: { house: House; variant?: 'plain' | 'glass' }) {
  const hours = Array.from({ length: 12 }, (_, i) => ({ time: `2026-10-16T${String(12 + i).padStart(2, '0')}:00`, temperature: house.temp - Math.abs(i - 3), condition: house.sky, rain: house.sky === 'rain' ? 0.4 : undefined, night: i > 7 }))
  const days = Array.from({ length: 5 }, (_, i) => ({ date: `2026-10-${17 + i}`, condition: house.sky, high: house.temp + i, low: house.temp - 7 + i }))
  return <GlassWeatherCard variant={variant} place={house.town} temperature={house.temp} condition={house.sky} high={house.temp + 2} low={house.temp - 6} hours={hours} days={days} note="From the station at the port, 12:40" />
}

const SAID = [
  { name: 'Ana Beridze', description: 'Stayed at Lantern House, October', rating: 5, text: 'The key was where they said, the stove was warm, and the sea was across the road.' },
  { name: 'Jonas Weidenfeld-Hohenstein', description: 'Three weeks at the Old Mill', rating: 4, text: 'It rained for nine days and we did not mind. The river is loud at night, which the page does say. We cooked, read and walked up to the bridge whenever it stopped, and the host brought us bread on Sundays without being asked. We would take the upper room again, for the light in the morning and for the quiet.' },
  { name: 'Mariam K.', description: 'Host at Chakvi', rating: 5, text: 'I answer at the desk, not on five phones.' },
]
function Home() {
  const { houses, member } = useStore()
  return (
    <>
      <h1 className="text-3xl font-semibold">Thirty houses by the Black Sea</h1>
      <GlassBentoGrid columns={4}>
        <GlassBentoTile across={2} down={2} title={<h2><a href="#/book/lantern" className="after:absolute after:inset-0">Lantern House</a></h2>} description="Two rooms and a stove, across the road from the sea" media={<img src={PIC('#7cc6e8', '#2a6f97')} alt="" />} />
        <GlassBentoTile title={<h2>Tonight</h2>} description="4 houses are free" ><GlassButton size="sm" onClick={() => (location.hash = '/stays')}>See them</GlassButton></GlassBentoTile>
        <GlassBentoTile title={<h2>Rating</h2>}><p className="text-4xl font-semibold tabular-nums">4.7</p></GlassBentoTile>
        <GlassBentoTile across={2} title={<h2>Free cancelling</h2>} description="Until noon on the day before. We send the money back the same day." />
      </GlassBentoGrid>
      <div className="grid gap-4 md:grid-cols-[20rem_1fr]">
        <Weather house={houses[0]} />
        <div className="grid content-start gap-4">
          <GlassSpotlightGroup className="grid gap-3 sm:grid-cols-3">
            {[['key', 'A key box', 'At every door, with a code of your own.'], ['leaf', 'Bread and tea', 'On the table when you arrive.'], ['wave', 'The sea', 'Never more than ten minutes on foot.']].map(([i, t, d]) => (
              <GlassSpotlightCard key={t} className="p-5"><span className="[&_svg]:size-6">{drawn(i)}</span><h3 className="pt-3 text-[17px] font-semibold">{t}</h3><p className="text-sm opacity-70">{d}</p><a className="text-sm underline" href="#/stays">More</a></GlassSpotlightCard>
            ))}
          </GlassSpotlightGroup>
          <div className="rounded-[20px] bg-[#0a5f8a] p-6"><GlassTiltCard className="w-72 max-w-full p-5"><GlassTiltLayer depth={40}><h3 className="text-xl font-semibold">Friend of the coast</h3></GlassTiltLayer><p data-member="">{member ?? 'No card yet'}</p>
            <GlassButton size="sm" onClick={() => ask('member', 'KS', () => put({ member: 'KS 0412 7731' })).then(() => toast.success('Your card is here'), () => toast.error('The card did not come', { description: 'Try again in a moment' }))}>Get the card</GlassButton></GlassTiltCard></div>
        </div>
      </div>
      <h2 className="text-xl font-semibold">What guests say</h2>
      <div className="grid gap-3 md:grid-cols-3">{SAID.map(({ text, ...one }) => <GlassTestimonial key={one.name} {...one} lines={4} trailing="2026">{text}</GlassTestimonial>)}</div>
      <GlassLeaderboard aria-label="Houses guests liked most" podium max={4} items={houses.map((h) => ({ id: h.id, name: h.label, description: h.town, score: h.score, change: h.change, href: `#/book/${h.id}` }))} format={{ minimumFractionDigits: 1 }} />
      <p className="h-[600px]">House rules, prices, and how to get here.</p>
      <GlassBackToTop showProgress />
    </>
  )
}

function Stays() {
  const { houses } = useStore()
  const map = useRef<GlassMapHandle>(null)
  const [query, setQuery] = useState(''), [dogs, setDogs] = useState(false), [chosen, setChosen] = useState<string | null>(null), [view, setView] = useState<any>(undefined)
  const found = houses.filter((h) => (!dogs || h.dogs) && `${h.label} ${h.town}`.toLowerCase().includes(query.toLowerCase()))
  const house = found.find((h) => h.id === chosen)
  w.view = view; w.chosen = chosen; w.map = map.current
  return (
    <>
      <h1 className="text-3xl font-semibold">Find a house</h1>
      <div className="flex flex-wrap items-center gap-3"><GlassInput aria-label="Search" placeholder="Town or house" value={query} onValueChange={setQuery} className="w-64" /><GlassChipGroup aria-label="Only"><GlassChip pressed={dogs} onPressedChange={setDogs}>Dogs welcome</GlassChip></GlassChipGroup></div>
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
        <GlassMap ref={map} aria-label="Houses" tiles={tile} attribution={<a href="#/">© Kolkhida Maps</a>} className="h-96" selected={chosen} onSelectedChange={setChosen} onValueCommit={setView}
          places={found.map((h) => ({ id: h.id, label: h.label, lat: h.lat, lng: h.lng, icon: drawn(h.icon), detail: <span>€{h.price} a night <a className="underline" href={`#/book/${h.id}`}>Book</a></span> }))}
          actions={<GlassButtonGroupItem aria-label="All houses" onClick={() => map.current?.fit()}><Glyph name="retry" /></GlassButtonGroupItem>} />
        {house ? <Weather house={house} /> : <GlassPanel className="p-5"><p>{found.length ? 'Press a house to see its weather.' : 'No house by that name.'}</p></GlassPanel>}
      </div>
      <GlassPanel className="p-2"><ul>{found.map((h) => <li key={h.id} className="flex items-center gap-3 p-2"><span className="[&_svg]:size-5">{drawn(h.icon)}</span><button className="flex-1 text-start" onClick={() => setChosen(h.id)}>{h.label}</button><span>€{h.price}</span></li>)}</ul></GlassPanel>
      <GlassBackToTop className="bottom-6" after={200} extended position="bottom-center" />
    </>
  )
}

const SLOTS = (month: string) => ['16', '17', '19', '23'].flatMap((d) => ['09:00', '10:30', '13:00', '16:30', '18:00'].map((t, i) => ({ value: `${month}-${d}T${t}`, disabled: i === 1 })))
function Book({ id }: { id: string }) {
  const { houses, bookings } = useStore()
  const house = houses.find((h) => h.id === id)
  const [slots, setSlots] = useState<{ value: string; disabled: boolean }[]>([]), [loading, setLoading] = useState(false), [slot, setSlot] = useState<string | null>(null)
  const load = (month: string) => { if (slots.some((s) => s.value.startsWith(month))) return; setLoading(true); void ask('slots', month, () => setSlots((was) => [...was.filter((s) => !s.value.startsWith(month)), ...SLOTS(month)])).catch(() => toast.error('The times did not come')).finally(() => setLoading(false)) }
  useEffect(() => load('2026-10'), [])
  w.slot = slot
  if (!house) return <p>No such house.</p>
  return (
    <>
      <h1 className="text-3xl font-semibold">Book {house.label}</h1>
      <GlassForm summary="Look at these again" className="max-w-2xl" onSubmit={async (v: any) => { w.sent = v; const answer = await ask('book', v, () => (v.plate === 'BA777AA' ? { plate: 'This car is on another booking.' } : undefined)); if (answer) return answer; put({ bookings: [...store.bookings, { id, slot: v.slot, plate: v.plate, zone: v.zone }] }); toast.success('Booked', { description: v.slot.replace('T', ' at ') }) }}>
        <GlassField name="slot"><GlassFieldLabel>When do you arrive?</GlassFieldLabel>
          <GlassBookingSlots required today="2026-10-15" min="2026-10-15" slots={slots} loading={loading} onMonthChange={load} value={slot} onValueChange={setSlot} className="w-full">Times are in Batumi.</GlassBookingSlots>
          <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError></GlassField>
        <GlassField name="passport"><GlassFieldLabel>Passport</GlassFieldLabel><GlassMaskedInput mask="##@@#####" uppercase required className="w-full" /><GlassFieldHint>As on the page with your picture</GlassFieldHint><GlassFieldError match="valueMissing">Enter the number.</GlassFieldError><GlassFieldError match="customError">Two digits, two letters, five digits.</GlassFieldError></GlassField>
        <GlassField name="plate"><GlassFieldLabel optional="Optional">Car</GlassFieldLabel><GlassMaskedInput mask="@@-###-@@" uppercase className="w-full" /><GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError></GlassField>
        <GlassField name="zone"><GlassFieldLabel>Your time zone</GlassFieldLabel><GlassTimeZonePicker defaultValue="local" date="2026-10-16" suggested={['local', 'Asia/Tbilisi', 'Europe/Istanbul']} className="w-full" required /></GlassField>
        <GlassFormMessage sent="See you there." />
        <GlassFormSubmit pendingLabel="Booking" successLabel="Booked">Book</GlassFormSubmit>
      </GlassForm>
      <ul data-bookings="">{bookings.map((b, i) => <li key={i}>{b.slot} {maskText('@@-###-@@', b.plate)} {b.zone}</li>)}</ul>
    </>
  )
}

function Hall() {
  const [by, setBy] = useState('code'), [code, setCode] = useState(''), [name, setName] = useState(''), [layout, setLayout] = useState<'qwerty' | 'qwertz'>('qwerty'), [note, setNote] = useState('')
  w.hall = { code, name, note }
  return (
    <div className="mx-auto grid w-full max-w-xl gap-5">
      <h1 className="text-3xl font-semibold">Welcome. Who are you?</h1>
      <GlassTabs aria-label="Find me by" value={by} onValueChange={setBy} options={[{ value: 'code', label: 'By code' }, { value: 'name', label: 'By name' }]} />
      <GlassForm onSubmit={async (v: any) => { w.sent = v; await ask('checkin', v, () => null) }}>
        {by === 'code' ? <GlassField name="code"><GlassFieldLabel>Booking code</GlassFieldLabel><GlassMaskedInput mask="KS-####-@@" uppercase literals inputMode="none" required value={code} onValueChange={setCode} className="w-full" /><GlassFieldError match="valueMissing">Enter your code.</GlassFieldError><GlassFieldError match="customError">A code looks like KS-1234-AB.</GlassFieldError></GlassField>
          : <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput inputMode="none" required value={name} onValueChange={setName} className="w-full" /><GlassFieldError match="valueMissing">Enter your name.</GlassFieldError></GlassField>}
        <GlassField name="note"><GlassFieldLabel optional="Optional">Anything we should know</GlassFieldLabel><GlassInput inputMode="none" value={note} onValueChange={setNote} className="w-full" /></GlassField>
        <GlassFormMessage sent="Your key is in box 4." />
        <GlassFormSubmit pendingLabel="Looking" successLabel="Found">Check in</GlassFormSubmit>
      </GlassForm>
      <GlassVirtualKeyboard layout={layout} extra={['-', '@']} labels={{ enter: 'go' }} className="w-full" />
      <GlassButton size="sm" className="justify-self-start" onClick={() => setLayout(layout === 'qwerty' ? 'qwertz' : 'qwerty')}>{layout === 'qwerty' ? 'Deutsch' : 'English'}</GlassButton>
    </div>
  )
}

const ACTIONS = ['Find a booking', 'New house', 'Call the guest']
function Desk() {
  const { houses, keys, bookings } = useStore()
  const [adding, setAdding] = useState(false), [find, setFind] = useState(false), [listening, setListening] = useState(false)
  useShortcut(keys['Find a booking'], () => setFind(true), { disabled: !keys['Find a booking'] || listening } as any)
  useShortcut(keys['New house'], () => setAdding(true), { disabled: !keys['New house'] || listening } as any)
  const change = (id: string, next: Partial<House>) => { const was = store.houses; put({ houses: was.map((h) => (h.id === id ? { ...h, ...next } : h)) }); ask('house', [id, next], () => null).catch(() => { put({ houses: was }); toast.error('Not saved', { description: 'The house is as it was' }) }) }
  w.listening = listening
  return (
    <>
      <h1 className="text-3xl font-semibold">Desk</h1>
      <GlassTable><GlassTableHeader><GlassTableRow><GlassTableHead>Icon</GlassTableHead><GlassTableHead>House</GlassTableHead><GlassTableHead numeric>Price</GlassTableHead></GlassTableRow></GlassTableHeader>
        <GlassTableBody>{houses.map((h) => <GlassTableRow key={h.id}><GlassTableCell><GlassIconPicker size="sm" required aria-label={`Icon of ${h.label}`} icons={ICONS} suggested={['home', 'key']} value={h.icon} onValueChange={(icon) => change(h.id, { icon: icon! })} /></GlassTableCell><GlassTableCell>{h.label}</GlassTableCell><GlassTableCell numeric>€{h.price}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>
      <div className="grid gap-4 md:grid-cols-2">
        <GlassPanel className="p-5"><h2 className="pb-3 text-[17px] font-semibold">Shortcuts</h2><ul className="grid gap-3">{ACTIONS.map((a) => <li key={a} className="flex items-center justify-between gap-4"><span className="min-w-0 text-[15px] font-medium">{a}</span><GlassShortcutRecorder aria-label={a} placeholder="None" className="w-44 shrink-0 sm:w-56" value={keys[a]} onRecordingChange={setListening} onValueChange={(next) => put({ keys: { ...store.keys, [a]: next } })} refuse={(k) => { const o = ACTIONS.find((x) => x !== a && store.keys[x] === k); return o && `Used by ${o}` }} /></li>)}</ul></GlassPanel>
        <GlassLeaderboard aria-label="This month" items={houses.map((h) => ({ id: h.id, name: h.label, score: h.score, change: h.change, me: h.id === 'dune', onSelect: () => change(h.id, { score: +((h.score ?? 4) + 0.3).toFixed(1) }) }))} max={3} />
      </div>
      <GlassDialog open={adding} onOpenChange={setAdding}><GlassDialogTrigger>New house</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New house</GlassDialogTitle><GlassDialogDescription>It is on the map as soon as you save it.</GlassDialogDescription>
        <GlassForm onSubmit={async (v: any) => { w.sent = v; await ask('new', v, () => put({ houses: [...store.houses, { ...FIRST[4], id: v.label.toLowerCase(), label: v.label, icon: v.icon, price: 70 }] })); setAdding(false) }}>
          <GlassField name="label"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Name it.</GlassFieldError></GlassField>
          <GlassField name="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker required icons={ICONS} /><GlassFieldError match="valueMissing">Pick an icon.</GlassFieldError></GlassField>
          <GlassField name="zone"><GlassFieldLabel>Time zone</GlassFieldLabel><GlassTimeZonePicker defaultValue="Asia/Tbilisi" className="w-full" /></GlassField>
          <GlassField name="licence"><GlassFieldLabel>Licence</GlassFieldLabel><GlassMaskedInput mask={['##-####', '##-####-@@']} uppercase literals className="w-full" /></GlassField>
          <GlassField name="call"><GlassFieldLabel>Shortcut</GlassFieldLabel><GlassShortcutRecorder className="w-full" /></GlassField>
          <GlassFormMessage sent="Saved." />
          <GlassFormSubmit>Save</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
      <GlassDialog open={find} onOpenChange={setFind}><GlassDialogContent><GlassDialogTitle>Bookings</GlassDialogTitle><GlassDialogDescription>{bookings.length} so far</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <div className="h-40" />
      <GlassDock aria-label="Desk" className="fixed inset-x-0 bottom-4 z-20 mx-auto max-w-[calc(100%-2rem)]">
        <GlassDockItem label="Bookings" icon={<Glyph name="calendar" />} badge={bookings.length} running={find} onSelect={() => setFind(true)} />
        <GlassDockItem label="New house" icon={<Glyph name="plus" />} running={adding} onSelect={() => setAdding(true)} />
        <GlassDockItem label="Sync" icon={<Glyph name="retry" />} color="#0a7d5a" onSelect={() => ask('sync', 1, () => toast.success('All in step')).catch(() => toast.error('No answer'))} />
        <GlassDockSeparator />
        <GlassDockItem label="Map" icon={<Glyph name="search" />} asChild><a href="#/stays" /></GlassDockItem>
        <GlassDockItem label="Payouts" icon={<Glyph name="download" />} disabled />
      </GlassDock>
    </>
  )
}

export function App() {
  const path = usePath()
  const [dark, setDark] = useState(() => (sessionStorage.dark ?? document.documentElement.dataset.theme) === 'dark')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; sessionStorage.dark = dark ? 'dark' : 'light' }, [dark])
  const links: [string, string][] = [['/', 'Home'], ['/stays', 'Stays'], ['/hall', 'Check in'], ['/desk', 'Desk']]
  const page: ReactNode = path === '/' ? <Home /> : path === '/stays' ? <Stays /> : path === '/hall' ? <Hall /> : path === '/desk' ? <Desk /> : <Book key={path} id={path.split('/')[2]} />
  return (
    <div className="text-neutral-900 dark:text-white">
      <GlassToaster />
      <GlassNavbar><GlassNavbarBrand href="#/">Kolkhida</GlassNavbarBrand><GlassNavbarLinks>{links.map(([to, name]) => <GlassNavbarLink key={to} href={`#${to}`} current={path === to}>{name}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction aria-label="Dark" onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      <main id="main" className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-6 px-4 pt-6 pb-10">{page}</main>
    </div>
  )
}
