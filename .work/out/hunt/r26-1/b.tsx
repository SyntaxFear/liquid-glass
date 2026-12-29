import { useEffect, useState } from 'react'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import R1 from '@/docs/demos/glass-result-page-basic'
import R2 from '@/docs/demos/glass-result-page-panel'
import W1 from '@/docs/demos/glass-wheel-picker-basic'
import W2 from '@/docs/demos/glass-wheel-picker-form'
import W3 from '@/docs/demos/glass-wheel-picker-options'
import S1 from '@/docs/demos/glass-scatter-plot-basic'
import S2 from '@/docs/demos/glass-scatter-plot-bubbles'
import P1 from '@/docs/demos/glass-product-card-basic'
import P2 from '@/docs/demos/glass-product-card-glass'
import P3 from '@/docs/demos/glass-product-card-grid'
import P4 from '@/docs/demos/glass-product-card-options'
const w = () => window as any
const Head = ({ title }: { title: string }) => <header className="mb-6 flex items-center justify-between"><h1 className="text-xl font-semibold">{title}</h1><GlassButton size="sm">Menu</GlassButton></header>
export const DemosR = () => <div className="flex flex-col items-center gap-8"><R1 /><R2 /><P1 /><P2 /></div>
export const DemosS = () => <div className="flex flex-col items-center gap-8"><W1 /><W2 /><W3 /><S1 /><S2 /></div>
export const DemosP = () => <div className="flex flex-col items-center gap-8"><P3 /><P4 /></div>

/** Pay: the form goes, the answer comes, a refusal is tried again. */
export function Pay() {
  const [at, setAt] = useState<'form' | 'pending' | 'error' | 'done'>('form')
  const go = (to: 'error' | 'done') => { setAt('pending'); setTimeout(() => setAt(to), 900) }
  return <div><Head title="Checkout" />
    {at === 'form' ? <GlassPanel className="mx-auto max-w-md p-5"><form onSubmit={(e) => { e.preventDefault(); go('error') }} className="flex flex-col gap-4"><GlassInput aria-label="Name" defaultValue="Nino" /><div className="h-[500px]" /><GlassButton type="submit">Pay €412</GlassButton></form></GlassPanel>
    : <GlassResultPage autoFocus kind={at} title={{ pending: 'Waiting for your bank', error: 'Your card was refused', done: 'You are going to Svaneti' }[at]} details={at === 'pending' ? undefined : <GlassDescriptionList><GlassDescriptionItem label="Booking" copy>GE-2291-AX</GlassDescriptionItem><GlassDescriptionItem label="Paid">{at === 'done' ? '€412.00' : 'Nothing'}</GlassDescriptionItem><GlassDescriptionItem label="Hotel">Mestia Panorama, two nights, breakfast</GlassDescriptionItem></GlassDescriptionList>}
        actions={at === 'pending' ? undefined : at === 'error' ? <><GlassResultPageAction onClick={() => go('done')}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setAt('form')}>Use another card</GlassResultPageAction></> : <><GlassResultPageAction asChild><a href="#trips">To my trips</a></GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => print()}>Print it</GlassResultPageAction></>}>{at === 'pending' ? 'This takes a few seconds.' : at === 'error' ? 'Nothing was paid.' : 'The tickets are on their way to your mail.'}</GlassResultPage>}
    <footer className="mt-6 text-sm">Terms</footer></div>
}
const two = (n: number) => ({ value: n, label: String(n).padStart(2, '0') })
/** An alarm in a sheet, saved and opened again. */
export function Alarm() {
  const [saved, setSaved] = useState({ h: 7, m: 30, half: 'AM' })
  const [open, setOpen] = useState(false)
  return <div><Head title="Alarm" /><p id="saved" className="mb-4 text-4xl">{saved.h}:{String(saved.m).padStart(2, '0')} {saved.half}</p>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetTrigger>Change</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Wake me at</GlassSheetTitle>
      <form className="flex flex-col items-center gap-5" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); w().form = [...f.entries()].join(';'); setSaved({ h: Number(f.get('h')), m: Number(f.get('m')), half: String(f.get('half')) }); setOpen(false) }}>
        <GlassWheelPicker aria-label="Time" className="w-full"><GlassWheel aria-label="Hour" name="h" loop options={Array.from({ length: 12 }, (_, i) => i + 1)} defaultValue={saved.h} /><GlassWheel aria-label="Minute" name="m" loop options={Array.from({ length: 60 }, (_, i) => two(i))} defaultValue={saved.m} /><GlassWheel aria-label="Half" name="half" options={['AM', 'PM']} defaultValue={saved.half} /></GlassWheelPicker>
        <GlassButton type="submit">Save</GlassButton></form></GlassSheetContent></GlassSheet></div>
}
/** Options from a server, a choice kept from the last visit, one wheel that depends on the other. */
export function Trip() {
  const all: Record<string, string[]> = { Georgia: ['Tbilisi', 'Batumi', 'Mestia'], Italy: ['Rome', 'Milan', 'Bari', 'Naples'], Peru: ['Lima'] }
  const [land, setLand] = useState('Italy'); const [city, setCity] = useState<string | null>('Bari'); const [got, setGot] = useState(false)
  useEffect(() => { const t = setTimeout(() => setGot(true), 500); return () => clearTimeout(t) }, [])
  return <div><Head title="Trip" /><p id="v">{land}/{city}</p><GlassWheelPicker aria-label="Where" className="w-80"><GlassWheel aria-label="Country" options={got ? Object.keys(all) : []} value={land} onValueChange={(v: any) => { setLand(v); setCity(all[v][0]) }} /><GlassWheel aria-label="City" options={got ? all[land] : []} value={city} onValueChange={(v: any) => setCity(v)} /></GlassWheelPicker></div>
}
const homes = Array.from({ length: 40 }, (_, i) => ({ id: i, name: `House ${i}`, km: ((i * 37) % 80) / 10, price: 60 + ((i * 53) % 160), rooms: 1 + i % 5, place: ['In town', 'By the water', 'In the hills'][i % 3] }))
export function Homes() {
  const [only, setOnly] = useState<string | null>(null); const [active, setActive] = useState<number | null>(null)
  const rows = homes.filter((h) => !only || h.place === only)
  return <div><Head title="Homes" /><GlassChipGroup aria-label="Place" className="mb-3">{['In town', 'By the water', 'In the hills'].map((p) => <GlassChip key={p} pressed={only === p} onPressedChange={(on) => setOnly(on ? p : null)}>{p}</GlassChip>)}</GlassChipGroup>
    <GlassScatterPlot aria-label="Homes" data={rows} x="km" xLabel="Distance" y="price" yLabel="A night" format={{ style: 'currency', currency: 'EUR' }} xFormat={(v) => `${v} km`} size="rooms" sizeLabel="Rooms" label="name" group="place" groups={[{ key: 'In town' }, { key: 'By the water', tone: 'orange' }, { key: 'In the hills', color: '#0f766e' }]} active={active} onActiveChange={setActive} />
    <p id="sel">{active === null ? 'none' : rows[active]?.name}</p></div>
}
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="#cde" d="M0 0h20v20H0z"/><circle cx="10" cy="10" r="6" fill="#e55"/></svg>')}`
export function Shop() {
  const [cart, setCart] = useState<string[]>([]); const [sale, setSale] = useState(false); const [liked, setLiked] = useState<string[]>(['b'])
  const goods = [{ id: 'a', title: 'Enamel mug', price: 24 }, { id: 'b', title: 'Kaffeefiltertütenhalter aus Olivenholz', price: 1249.5 }, { id: 'c', title: 'Bowl', price: 42 }, { id: 'd', title: 'Lamp', price: null }]
  return <div><Head title={`Shop, ${cart.length} in the cart`} /><GlassButton onClick={() => setSale(!sale)} className="mb-4">Sale</GlassButton>
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">{goods.map((g) => <li key={g.id} className="flex"><GlassProductCard id={g.id} title={<a href={`#${g.id}`}>{g.title}</a>} description="Sea blue" media={<GlassImage src={pic} alt="" />} price={sale && g.price ? g.price / 2 : g.price} originalPrice={sale ? g.price : undefined} currency="EUR" rating={4.5} ratingCount={g.id === 'b' ? 12840 : undefined} soldOut={cart.filter((x) => x === g.id).length > 1}
      mediaAction={<GlassToggle size="sm" aria-label={`Keep ${g.title}`} pressed={liked.includes(g.id)} onPressedChange={(on) => setLiked((l) => (on ? [...l, g.id] : l.filter((x) => x !== g.id)))}>♥</GlassToggle>}
      onAdd={async () => { await new Promise((d) => setTimeout(d, 500)); if (g.id === 'c') return false; setCart((c) => [...c, g.id]) }} /></li>)}</ul></div>
}
