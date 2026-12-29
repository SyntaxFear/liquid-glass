import { useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { FavouriteIcon, ShoppingBag01Icon, Settings01Icon, Logout01Icon } from '@hugeicons/core-free-icons'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassUserMenu, GlassUserMenuAccounts } from '@/components/liquid-glass/glass-user-menu'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassDialog, GlassDialogContent, GlassDialogDescription, GlassDialogTitle, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'

const pic = (c: string, i = 0) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#e9e4da"/><ellipse cx="100" cy="150" rx="60" ry="16" fill="#0002"/><rect x="${60 + 30 * Math.sin(i / 6)}" y="60" width="50" height="90" rx="10" fill="${c}"/><circle cx="${100 + 50 * Math.cos(i / 5.73)}" cy="70" r="12" fill="#222"/></svg>`)}`
const GOODS = [
  { id: 'chair', title: 'Oak chair', description: 'Blue cushion', price: 189, originalPrice: 240, badge: '−21%', colour: '#3a6ea5', kind: 'home', rating: 4.6, ratingCount: 128 },
  { id: 'lamp', title: 'Reading lamp', description: 'Brass and linen', price: 89, colour: '#c9a24b', kind: 'home', rating: 4.1, ratingCount: 12 },
  { id: 'pack', title: 'Ridge backpack', description: '32 l, moss green', price: 84.5, colour: '#2f7d5f', kind: 'out' },
  { id: 'tent', title: 'Two-person tent for the mountains', description: '1.9 kg, up in four minutes', price: 249, colour: '#f08a4b', kind: 'out', soldOut: true },
]
const accounts = [{ value: 'me', name: 'Ana Beridze', email: 'ana@example.com' }, { value: 'work', name: 'Studio Beridze', email: 'office@studio.example' }]
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export const Shop = () => {
  const [kind, setKind] = useState('all'), [cart, setCart] = useState<Record<string, number>>({}), [liked, setLiked] = useState<string[]>([])
  const [seen, setSeen] = useState<string | null>(null), [colour, setColour] = useState('blue'), [angle, setAngle] = useState(0)
  const [pay, setPay] = useState(false), [who, setWho] = useState('me'), [paid, setPaid] = useState(false)
  const [country, setCountry] = useState<string | null>('GE'), [card, setCard] = useState<GlassCardValue | null>(null), [kept, setKept] = useState<string | null>('new')
  const [orders, setOrders] = useState<string[]>([])
  const thing = GOODS.find((g) => g.id === seen), n = Object.values(cart).reduce((a, b) => a + b, 0)
  const total = GOODS.reduce((a, g) => a + (cart[g.id] ?? 0) * g.price, 0)
  const photos = useMemo(() => Array.from({ length: 36 }, (_, i) => pic(colour === 'blue' ? '#3a6ea5' : '#a53a4b', i)), [colour])
  const add = async (id: string) => { await wait(500); if (id === 'lamp' && !cart.lamp && !(window as any).ok1) { (window as any).ok1 = 1; throw new Error('no') } setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })) }
  return <>
    <GlassNavbar><GlassNavbarBrand href="#top">Nook</GlassNavbarBrand>
      <GlassNavbarLinks><GlassNavbarLink href="#shop" current>Shop</GlassNavbarLink><GlassNavbarLink href="#orders">Orders</GlassNavbarLink></GlassNavbarLinks>
      <GlassNavbarActions><GlassNavbarAction id="cart" onClick={() => setPay(true)}><HugeiconsIcon icon={ShoppingBag01Icon} />{n}</GlassNavbarAction>
        <GlassUserMenu variant="plain" user={accounts.find((a) => a.value === who)}><GlassUserMenuAccounts accounts={accounts} value={who} onValueChange={(v) => { setWho(v); toast(`Hello, ${accounts.find((a) => a.value === v)?.name}`) }} /><GlassMenuSeparator />
          <GlassMenuItem onSelect={() => setPay(true)}><HugeiconsIcon icon={Settings01Icon} />Your cart</GlassMenuItem><GlassMenuItem onSelect={() => setSeen('chair')}><HugeiconsIcon icon={Logout01Icon} />Last seen</GlassMenuItem></GlassUserMenu></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-24">
      <GlassPageHeader title="For the house" description="Four things we like this month." />
      <GlassTabs aria-label="Kind" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'All' }, { value: 'home', label: 'Home' }, { value: 'out', label: 'Outside' }]} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{GOODS.filter((g) => kind === 'all' || g.kind === kind).map(({ id, colour: c, kind: _, ...g }) => <li key={id} className="flex">
        <GlassProductCard {...g} title={<a href={`#${id}`} onClick={(e) => { e.preventDefault(); setSeen(id) }}>{g.title}</a>} media={<GlassImage src={pic(c)} alt="" />} onAdd={() => add(id)}
          mediaAction={<GlassToggle size="sm" aria-label={`Keep ${g.title}`} pressed={liked.includes(id)} onPressedChange={(on) => setLiked((l) => (on ? [...l, id] : l.filter((x) => x !== id)))} icon={<HugeiconsIcon icon={FavouriteIcon} />} />}>
          {id === 'pack' && <GlassChipGroup aria-label="Size"><GlassChip pressed>32 l</GlassChip><GlassChip>45 l</GlassChip></GlassChipGroup>}
        </GlassProductCard></li>)}</ul>
      <ol id="orders">{orders.map((o) => <li key={o}>{o}</li>)}</ol>
    </main>
    <GlassDialog open={!!thing} onOpenChange={(o) => !o && setSeen(null)}><GlassDialogContent className="max-w-md"><GlassDialogTitle>{thing?.title ?? 'Oak chair'}</GlassDialogTitle><GlassDialogDescription>{thing?.description}</GlassDialogDescription>
      <GlassViewer360 alt="An oak chair" images={photos} value={angle} onValueChange={setAngle} autoPlay ratio={4 / 3} />
      <GlassChipGroup aria-label="Colour" className="justify-center"><GlassChip pressed={colour === 'blue'} onPressedChange={() => setColour('blue')}>Blue</GlassChip><GlassChip pressed={colour === 'red'} onPressedChange={() => setColour('red')}>Red</GlassChip><GlassChip onPressedChange={() => setAngle(180)}>Back</GlassChip></GlassChipGroup>
      <GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { void add(seen!); toast.success('In your cart') }}>Add</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassSheet side="right" open={pay} onOpenChange={setPay}><GlassSheetContent><GlassSheetTitle>Pay ${total}</GlassSheetTitle><GlassSheetBody>
      <GlassForm id="pay" className="flex flex-col gap-4" onSubmit={async (v: any) => { (window as any).sent = v; await wait(600); if (card?.number?.endsWith('0002')) return { card: 'The bank said no to this card.' }; setPaid(true); setOrders((o) => [...o, `Order ${o.length + 1} to ${country}`]); setCart({}) }}>
        <GlassField name="mail"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required defaultValue="ana@example.com" className="w-full" /></GlassField>
        <GlassField name="country"><GlassFieldLabel>Send it to</GlassFieldLabel><GlassCountryPicker required value={country} onValueChange={setCountry} suggested={['GE', 'TR']} className="w-full" /><GlassFieldHint>{country === 'GE' ? 'Two days' : 'A week'}</GlassFieldHint><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
        <GlassSelect label="Pay with" value={kept} onValueChange={(v) => { setKept(v); setCard(v === 'visa' ? { number: '4242424242424242', expiry: '12/34', cvc: '123' } : null) }} options={[{ value: 'new', label: 'A new card' }, { value: 'visa', label: 'Visa 4242' }]} />
        <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required value={card} onValueChange={setCard} className="w-full" /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /><GlassFieldError /></GlassField>
        <GlassFormMessage sent="Paid. Thank you." />
        <GlassConfetti active={paid} onEnd={() => setPaid(false)}><GlassFormSubmit pendingLabel="Paying" successLabel="Paid" className="w-full">Pay</GlassFormSubmit></GlassConfetti>
      </GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassToaster />
  </>
}
