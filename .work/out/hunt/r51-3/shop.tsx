import { useMemo, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassCookieConsent, useCookieConsent } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const log = (...a: any[]) => (w().said ??= []).push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '))
const later = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(r, ms, v))

const cloth = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 120 80"><rect width="120" height="80" fill="${a}"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 10 + 5} 0v80M0 ${i * 10 + 5}h120" stroke="${b}" stroke-width="${i % 3 ? 1 : 3}"/>`).join('')}<circle cx="60" cy="40" r="6" fill="#fff"/><text x="60" y="41" font-size="3" text-anchor="middle">wool</text></svg>`)}`
const COLOURS: Record<string, string> = { Moss: cloth('#5d7a4c', '#d9e0b0'), Rust: cloth('#b5532c', '#f3cf9a'), Night: cloth('#1c2a4a', '#6f86c0') }
type Product = { id: string; name: string; price: number; way: string[] }
const products: Product[] = [
  { id: 'hill', name: 'Hill blanket', price: 120, way: ['home', 'blankets', 'wool'] },
  { id: 'lake', name: 'Lake blanket', price: 90, way: ['home', 'blankets', 'cotton'] },
  { id: 'stove', name: 'Stove cushion', price: 38, way: ['home', 'cushions'] },
  { id: 'fell', name: 'Fell scarf', price: 54, way: ['wear', 'scarves'] },
]
const kinds: GlassCascaderOption[] = [
  { value: 'home', label: 'For the house', children: [{ value: 'blankets', label: 'Blankets', children: [] }, { value: 'cushions', label: 'Cushions' }] },
  { value: 'wear', label: 'To wear', children: [{ value: 'scarves', label: 'Scarves' }, { value: 'hats', label: 'Hats' }] },
]
let tries = 0
const said = [
  { name: 'Ana Beridze', at: 'Tbilisi', rating: 5, text: 'So warm that we sold the second heater. The wool is thick, and it does not scratch at all, not even the children, who find something wrong with every blanket that we have ever owned in this house.' },
  { name: 'Kwame Boateng', at: 'Accra', rating: 4, text: 'It is warm, but heavy. I took it up the mountain twice and it came down twice, without a loose thread.' },
  { name: 'Mina Sato', at: 'Kyoto', rating: 5, text: 'The colour is softer than in the picture.' },
  { name: 'Jon Lund', at: 'Oslo', rating: 2, text: 'Too heavy for me.' },
]
const words = ['warm', 'heavy', 'soft', 'wool', 'colour', 'thread', 'children', 'mountain']
const cost: Record<string, number> = { GE: 6, NO: 14, JP: 22, GB: 12 }
const categories = [
  { id: 'necessary', label: 'Necessary', description: 'Your bag.', required: true },
  { id: 'maps', label: 'Maps', description: 'The map of our shops comes from another site.' },
]

function Map() {
  const { choice, ask } = useCookieConsent()
  return (
    <GlassPanel className="p-4">
      {choice?.maps ? <div className="grid h-40 place-items-center rounded-2xl bg-[#8cc4dc]" data-testid="map">The shop on a map</div> : <GlassEmptyState size="sm" title="The map needs your yes" actions={<GlassEmptyStateAction onClick={ask}>Choose</GlassEmptyStateAction>}>It comes from another site.</GlassEmptyState>}
    </GlassPanel>
  )
}

export function Shop() {
  const [kind, setKind] = useState<string[] | null>(null)
  const [open, setOpen] = useState<Product>(products[0])
  const [colour, setColour] = useState('Moss')
  const [word, setWord] = useState<number | null>(null)
  const [order, setOrder] = useState<string | null>('best')
  const [name, setName] = useState('')
  const [font, setFont] = useState<string | null>(null)
  const [bag, setBag] = useState<{ id: string; colour: string; name: string; font: string | null }[]>([])
  const [paying, setPaying] = useState(false)
  const [country, setCountry] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)
  const { ask } = useCookieConsent()
  const shown = products.filter((p) => !kind || kind.every((k, i) => p.way[i] === k))
  const data = useMemo(() => words.map((label) => ({ label, value: { warm: 40, heavy: 28, soft: 20, wool: 16, colour: 12, thread: 8, children: 6, mountain: 5 }[label]! })), [])
  const reviews = said.filter((s) => word === null || s.text.toLowerCase().includes(words[word])).sort((a, b) => (order === 'best' ? b.rating - a.rating : a.rating - b.rating))
  const total = bag.reduce((n, b) => n + products.find((p) => p.id === b.id)!.price, 0)
  const go = (p: Product) => { setOpen(p); setWord(null); document.getElementById('main')?.scrollIntoView() }
  return (
    <div className="min-h-screen">
      <GlassCookieConsent policy={<a href="#privacy">Read more</a>} categories={categories} />
      <GlassToaster />
      <GlassNavbar>
        <GlassNavbarBrand href="#top">Halden</GlassNavbarBrand>
        <GlassNavbarLinks>
          <GlassNavbarLink href="#main" current>Shop</GlassNavbarLink>
          <GlassNavbarLink href="#reviews">Reviews</GlassNavbarLink>
          <GlassNavbarLink href="#map">Our shops</GlassNavbarLink>
        </GlassNavbarLinks>
        <GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => { setDone(null); setPaying(true) }}>Bag {bag.length}</GlassNavbarAction></GlassNavbarActions>
      </GlassNavbar>
      <main id="main" className="mx-auto grid max-w-5xl gap-8 p-4 pt-8 md:grid-cols-[18rem_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <GlassField>
            <GlassFieldLabel>What for</GlassFieldLabel>
            <GlassCascader
              options={kinds} value={kind} onValueChange={(v) => { log('kind', v); setKind(v) }} placeholder="Everything" className="w-full" anyLevel
              loadChildren={async (o) => { log('load', o.value); await later(400, 0); if (tries++ === 0) throw new Error('offline'); return [{ value: 'wool', label: 'Wool' }, { value: 'cotton', label: 'Cotton' }] }}
            />
          </GlassField>
          <GlassPanel className="p-1.5"><GlassItemGroup>
            {shown.map((p) => <GlassItem key={p.id} title={p.name} meta={`€${p.price}`} onClick={() => go(p)} />)}
            {!shown.length && <p className="p-4 text-sm" data-testid="none">Nothing of this kind yet</p>}
          </GlassItemGroup></GlassPanel>
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <h1 className="text-2xl font-semibold">{open.name}</h1>
          <GlassMagnifier zoom={2.5} className="aspect-[3/2] max-w-xl">
            <div className="relative size-full"><img src={COLOURS[colour]} alt={`${open.name} in ${colour}`} className="size-full object-cover" />{name && <span data-testid="sewn" className="absolute right-4 bottom-3 text-lg text-white" style={{ fontFamily: font ? `${font}, var(--font-sans)` : undefined }}>{name}</span>}</div>
          </GlassMagnifier>
          <GlassTabs aria-label="Colour" value={colour} onValueChange={setColour} options={Object.keys(COLOURS).map((c) => ({ value: c, label: c }))} />
          <div className="grid gap-4 sm:grid-cols-2">
            <GlassField><GlassFieldLabel>Sew a name on it</GlassFieldLabel><GlassInput value={name} onChange={(e) => setName(e.target.value)} className="w-full" /></GlassField>
            <GlassField><GlassFieldLabel>Letters</GlassFieldLabel><GlassFontPicker value={font} onValueChange={(f) => { log('font', f); setFont(f) }} placeholder="As ours" suggested={['Georgia', 'Verdana']} className="w-full" /></GlassField>
          </div>
          <GlassButton material="tinted" className="self-start bg-[#0088ff] text-white" onClick={() => { const it = { id: open.id, colour, name, font }; setBag((b) => [...b, it]); toast.success('In your bag', { description: `${open.name}, ${colour}`, action: { label: 'Undo', onAction: () => setBag((b) => b.filter((x) => x !== it)) } }) }}>Put in the bag</GlassButton>
          <section id="reviews" className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold">What people say</h2>
            <GlassWordCloud aria-label="Words of the reviews" height={200} data={data} active={word} onActiveChange={(i) => { log('word', i); setWord(i) }} />
            <div className="flex flex-wrap items-center gap-3"><GlassSelect label="First" value={order} onValueChange={setOrder} options={[{ value: 'best', label: 'The best' }, { value: 'worst', label: 'The worst' }]} /><span data-testid="count">{reviews.length} of {said.length}</span></div>
            <div className="grid gap-4 sm:grid-cols-2">{reviews.map((r) => <GlassPanel key={r.name} className="p-5"><GlassTestimonial name={r.name} description={r.at} rating={r.rating} lines={3}>{r.text}</GlassTestimonial></GlassPanel>)}</div>
          </section>
          <section id="map"><Map /></section>
          <footer className="flex gap-3 pb-8"><GlassSoftButton variant="bare" onClick={ask}>Cookies</GlassSoftButton></footer>
        </div>
      </main>
      <GlassSheet side="right" open={paying} onOpenChange={setPaying}>
        <GlassSheetContent>
          <GlassSheetTitle>Your bag</GlassSheetTitle>
          <GlassSheetBody>
            {done ? <p data-testid="done">{done}</p> : !bag.length ? <p data-testid="empty">It is empty.</p> : (
              <div className="flex flex-col gap-5">
                <GlassItemGroup>{bag.map((b, i) => <GlassItem key={i} title={products.find((p) => p.id === b.id)!.name} description={[b.colour, b.name].filter(Boolean).join(', ')} meta={`€${products.find((p) => p.id === b.id)!.price}`} />)}</GlassItemGroup>
                <GlassForm onSubmit={async (v: any) => { log('order', v); await later(500, 0); if (v.country === 'JP') return { country: 'Not to Japan this week.' }; setDone(`On its way to ${v.country}`); setBag([]) }}>
                  <GlassField name="country"><GlassFieldLabel>Send it to</GlassFieldLabel><GlassCountryPicker required countries={Object.keys(cost)} value={country} onValueChange={(c) => { log('country', c); setCountry(c) }} className="w-full" /><GlassFieldHint>{country ? `€${cost[country]} for the post` : 'Four countries'}</GlassFieldHint><GlassFieldError match="valueMissing">Choose a country.</GlassFieldError></GlassField>
                  <p data-testid="total" className="px-4">Together €{total + (country ? cost[country] : 0)}</p>
                  <GlassFormMessage />
                  <GlassFormSubmit pendingLabel="Ordering" successLabel="Ordered">Order</GlassFormSubmit>
                </GlassForm>
                <GlassHoldButton variant="soft" className="self-start" onConfirm={() => { const was = bag; setBag([]); toast('The bag is empty', { action: { label: 'Undo', onAction: () => setBag(was) } }) }}>Hold to empty the bag</GlassHoldButton>
              </div>
            )}
          </GlassSheetBody>
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
