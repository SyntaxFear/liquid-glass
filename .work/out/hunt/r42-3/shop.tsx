import { useEffect, useRef, useState } from 'react'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassAddressInput, type GlassAddress, type GlassAddressOption } from '@/components/liquid-glass/glass-address-input'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const w = window as any
const wait = (ms: number, s?: AbortSignal) => new Promise<void>((d, f) => { const t = setTimeout(d, ms); s?.addEventListener('abort', () => { clearTimeout(t); f(s.reason) }) })
const pic = (c: string, d: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 200 200"><path fill="${c}" d="M0 0h200v200H0z"/><circle cx="100" cy="100" r="60" fill="${d}"/><path d="M40 100h120M100 40v120" stroke="#fff" stroke-width="1"/><text x="60" y="80" font-size="6" fill="#fff">No. 214 hand made</text></svg>`)}`
const things = [{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, originalPrice: 32, rating: 4.6, ratingCount: 88, c: ['#cde0ee', '#2b7a99'] }, { id: 'lamp', title: 'Reading lamp', description: 'Brass and linen', price: 89, badge: 'New', c: ['#e6dcf2', '#5b3f86'] }, { id: 'radio', title: 'Kitchen radio', price: 129.5, soldOut: true, c: ['#f4dcc4', '#e4573d'] }, { id: 'pack', title: 'Ridge backpack with a very long name for a thing', price: null, c: ['#cfe3d6', '#2f7d5f'] }]
const KNOWN: any[] = [['US', '548 Market Street', '94104', 'San Francisco', 'CA'], ['US', '18 Marlborough Street', '02116', 'Boston', 'MA'], ['US', '233 Marcy Avenue', '11211', 'Brooklyn', 'NY']]
const STATES = { US: [{ value: 'CA', label: 'California' }, { value: 'MA', label: 'Massachusetts' }, { value: 'NY', label: 'New York' }] }
export const Shop = () => {
  const [list, setList] = useState<typeof things | null>(null)
  const [seen, setSeen] = useState<any>(null)
  const [side, setSide] = useState('Front')
  const [cart, setCart] = useState<string[]>([])
  const [open, setOpen] = useState(false)
  const [address, setAddress] = useState<Partial<GlassAddress>>({ country: 'US' })
  const [used, setUsed] = useState<string | null>(null)
  const [done, setDone] = useState<any>(null)
  const [keep, setKeep] = useState<string[]>([])
  const down = useRef(true)
  useEffect(() => { void wait(700).then(() => setList(things as any)) }, [])
  Object.assign(w, { cart, address, used, done, setList, keep })
  const add = async (id: string) => { await wait(600); if (id === 'lamp' && down.current) { down.current = false; throw new Error('no') } setCart((c) => [...c, id]) }
  const load = async (q: string, signal: AbortSignal, country: string | null): Promise<GlassAddressOption[]> => { (w.asked ??= []).push(q); await wait(300, signal); if (q.includes('err')) throw new Error('down'); return KNOWN.filter(([c, s]) => c === country && s.toLowerCase().includes(q.toLowerCase())).map(([country, line1, postalCode, city, region]) => ({ value: line1, label: line1, description: city, address: async (s) => { await wait(500, s); return { country, line1, postalCode, city, region } } })) }
  return <main className="min-h-dvh pb-20">
    <GlassNavbar><GlassNavbarBrand href="#top">Harbour Shop</GlassNavbarBrand><GlassNavbarActions><GlassButton onClick={() => setOpen(true)}>{`Cart ${cart.length}`}</GlassButton></GlassNavbarActions></GlassNavbar>
    <div className="mx-auto max-w-5xl p-4">
      {done ? <div className="mx-auto max-w-lg space-y-4"><h1 className="text-2xl font-semibold">Thank you</h1><GlassTicket title="Collect your order" description={[done.line1, done.city].filter(Boolean).join(', ')} details={[{ label: 'Things', value: cart.length }, { label: 'From', value: '10:00' }, { label: 'Name', value: 'Anastasia Papadopoulou-Beridze' }]} code="https://shop.example/t/48213" number="NT-48213" status={done.status ?? 'valid'}><GlassButton onClick={() => setDone({ ...done, status: 'used' })}>Collected</GlassButton></GlassTicket></div>
      : <><h1 className="mb-4 text-2xl font-semibold">For the kitchen</h1>
      {!list ? <p>Loading</p> : <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{list.map(({ id, c, ...one }: any) => <li key={id} className="flex"><GlassProductCard {...one} currency="EUR" title={<h2><a href={'#' + id} onClick={(e) => { e.preventDefault(); setSeen({ id, c, ...one }) }}>{one.title}</a></h2>} media={<GlassImage src={pic(c[0], c[1])} alt="" />} mediaAction={<GlassToggle size="sm" aria-label={`Keep ${one.title}`} pressed={keep.includes(id)} onPressedChange={(on) => setKeep((k) => (on ? [...k, id] : k.filter((x) => x !== id)))}>♥</GlassToggle>} onAdd={one.price == null ? undefined : () => add(id)}>{id === 'mug' && <GlassChipGroup aria-label="Colour"><GlassChip defaultPressed>Blue</GlassChip><GlassChip defaultPressed={false}>Red</GlassChip></GlassChipGroup>}</GlassProductCard></li>)}</ul>}</>}
    </div>
    <GlassDialog open={!!seen} onOpenChange={(o) => !o && setSeen(null)}><GlassDialogContent className="max-w-md">{seen && <><GlassDialogTitle>{seen.title}</GlassDialogTitle>
      <GlassMagnifier zoom={3} className="aspect-square" detail={pic(side === 'Front' ? seen.c[0] : seen.c[1], side === 'Front' ? seen.c[1] : seen.c[0])}><img src={pic(side === 'Front' ? seen.c[0] : seen.c[1], side === 'Front' ? seen.c[1] : seen.c[0])} alt={side} /></GlassMagnifier>
      <GlassTabs aria-label="Side" value={side} onValueChange={setSide} options={['Front', 'Back'].map((value) => ({ value, label: value }))} /></>}</GlassDialogContent></GlassDialog>
    <GlassSheet open={open} onOpenChange={setOpen}><GlassSheetContent><GlassSheetTitle>Your cart</GlassSheetTitle><GlassSheetBody>
      <div className="flex flex-col gap-4 pb-2"><p>{cart.length} things{used && `, ${used} taken`}</p>
        <GlassCoupon offer="20% off" title="Your first order" code="HELLO20" expires="2099-01-31" applied={used === 'HELLO20'} onApply={async (code) => { await wait(500); setUsed(code) }} />
        <GlassCoupon offer="€5 off" title="Autumn days" code="LEAVES5" expires="2099-11-30" applied={used === 'LEAVES5'} onApply={async () => { await wait(500); return false }} />
        <GlassForm onSubmit={async (sent: any) => { w.sent = sent; await wait(600); if (sent['to.city'] === 'Boston') return { 'to.city': 'Not on Sundays.' }; setOpen(false); setDone(address); toast('Ordered') }}>
          <GlassAddressInput legend="Where to" name="to" required value={address} onValueChange={setAddress} loadOptions={load} regions={STATES} suggested={['US', 'GE']} autoComplete="shipping" />
          <div className="flex items-center gap-3"><GlassFormMessage /><GlassFormSubmit className="ms-auto">Order</GlassFormSubmit></div></GlassForm></div></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster side="bottom" />
  </main>
}
