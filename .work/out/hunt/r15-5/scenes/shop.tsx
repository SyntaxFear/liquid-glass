// @ts-nocheck
import { useState } from 'react'
import { wait, log, page, pic } from './shared'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassItem, GlassItemGroup, GlassItemAction } from '@/components/liquid-glass/glass-item'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
const usd = (n) => new Intl.NumberFormat('en', { style: 'currency', currency: 'USD' }).format(n)
const goods = ['Linen shirt', 'Wool cardigan with horn buttons', 'Canvas tote', 'Rain jacket', 'Walking boots', 'Merino socks', 'Sun hat', 'Leather belt'].map((name, i) => ({ id: 'g' + i, name, price: 18 + i * 23.5, stars: 3.2 + (i % 4) * 0.5, count: 12 + i * 31, hue: i * 45, kind: i % 2 ? 'Knit' : 'Woven' }))
export function Shop() {
  const [cart, setCart] = useState([]), [open, setOpen] = useState(null), [max, setMax] = useState(200), [kinds, setKinds] = useState([]), [sort, setSort] = useState('new'), [size, setSize] = useState('M'), [n, setN] = useState(1), [show, setShow] = useState(false), [tab, setTab] = useState('about'), [code, setCode] = useState('')
  const shown = goods.filter((g) => g.price <= max && (!kinds.length || kinds.includes(g.kind))).sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)
  const add = (g, q = 1) => { log('add', g.id, q); setCart((c) => c.some((l) => l.id === g.id) ? c.map((l) => l.id === g.id ? { ...l, q: l.q + q } : l) : [...c, { id: g.id, q }]); toast.success('Added to the cart', { description: g.name, action: { label: 'View', onAction: () => setShow(true) } }) }
  const p = goods.find((g) => g.id === open), sum = cart.reduce((s, l) => s + goods.find((g) => g.id === l.id).price * l.q, 0)
  return (
    <div className={page}>
      <GlassToaster />
      <div className="sticky top-4 z-30 mx-auto flex max-w-6xl items-center gap-4 px-6 pt-4">
        <GlassCard className="flex w-full items-center gap-4 rounded-full px-5 py-2"><b>Alder &amp; Co</b><span className="ms-auto" />
          <GlassSheet side="right" open={show} onOpenChange={setShow}>
            <GlassSheetTrigger size="sm">Cart ({cart.reduce((s, l) => s + l.q, 0)})</GlassSheetTrigger>
            <GlassSheetContent>
              <GlassSheetTitle>Your cart</GlassSheetTitle>
              <GlassSheetBody>
                {!cart.length ? <GlassEmptyState size="sm" title="Nothing in it yet" /> : <GlassItemGroup aria-label="Cart">{cart.map((l) => { const g = goods.find((x) => x.id === l.id); return <GlassItem key={l.id} media={<img src={pic(g.hue)} alt="" className="size-12 rounded-lg object-cover" />} title={g.name} description={usd(g.price * l.q)} actions={<GlassNumberInput size="sm" aria-label={'How many ' + g.name} min={1} max={9} value={l.q} onValueChange={(q) => setCart((c) => c.map((x) => x.id === l.id ? { ...x, q } : x))} />} swipeActions={[{ label: 'Remove', icon: <i />, tone: 'red', onSelect: () => setCart((c) => c.filter((x) => x.id !== l.id)) }]} /> })}</GlassItemGroup>}
                <GlassInputGroup className="mt-4 w-full"><GlassInputGroupInput aria-label="Gift code" placeholder="Gift code" value={code} onValueChange={setCode} /><GlassInputGroupButton onClick={() => log('code', code)}>Apply</GlassInputGroupButton></GlassInputGroup>
                <p className="mt-4 flex justify-between"><span>Total</span><b>{usd(sum)}</b></p>
              </GlassSheetBody>
              <GlassSheetFooter><GlassSheetClose>Keep looking</GlassSheetClose><GlassSheetClose variant="solid" onClick={() => log('checkout', sum)}>Check out</GlassSheetClose></GlassSheetFooter>
            </GlassSheetContent>
          </GlassSheet>
        </GlassCard>
      </div>
      {!p ? <main className="mx-auto grid max-w-6xl grid-cols-[15rem_1fr] gap-8 px-6 py-10">
        <aside className="flex flex-col gap-6">
          <h2 className="font-semibold">Filters</h2>
          <RangeSlider label="Up to" value={max} min={20} max={200} step={5} onChange={setMax} />
          <div className="flex flex-col gap-3">{['Woven', 'Knit'].map((k) => <Checkbox key={k} label={k} checked={kinds.includes(k)} onChange={(on) => setKinds((s) => on ? [...s, k] : s.filter((x) => x !== k))} />)}</div>
          <GlassChipGroup aria-label="Sizes">{['S', 'M', 'L', 'XL'].map((s) => <GlassChip key={s} defaultPressed={s === 'M'}>{s}</GlassChip>)}</GlassChipGroup>
          <GlassButton onClick={() => { setMax(200); setKinds([]) }}>Clear all</GlassButton>
        </aside>
        <section>
          <div className="mb-6 flex items-center justify-between"><h1 className="text-2xl font-semibold">New in</h1><GlassSelect label="Sort" value={sort} onValueChange={setSort} options={[{ value: 'new', label: 'Newest' }, { value: 'low', label: 'Price, low to high' }, { value: 'high', label: 'Price, high to low' }]} /></div>
          {!shown.length && <GlassEmptyState title="Nothing in that range">Move the price up.</GlassEmptyState>}
          <div className="grid grid-cols-3 gap-6">{shown.map((g) => <div key={g.id} data-good={g.id} className="flex flex-col gap-2"><div className="relative"><img src={pic(g.hue)} alt={g.name} className="aspect-square w-full rounded-2xl object-cover" onClick={() => setOpen(g.id)} /><GlassBadge className="absolute top-3 left-3">New</GlassBadge><GlassButton size="sm" className="absolute right-3 bottom-3" onClick={() => add(g)}>Add</GlassButton></div><b>{g.name}</b><GlassRating readOnly size="sm" value={g.stars} count={g.count} /><span>{usd(g.price)}</span></div>)}</div>
        </section>
      </main> : <main className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-10">
        <img src={pic(p.hue)} alt={p.name} className="w-full rounded-3xl" />
        <div className="flex flex-col items-start gap-5">
          <GlassButton size="sm" onClick={() => setOpen(null)}>Back</GlassButton>
          <h1 className="text-3xl font-semibold">{p.name}</h1><GlassRating readOnly value={p.stars} count={p.count} /><p className="text-xl">{usd(p.price)}</p>
          <GlassToggleGroup aria-label="Size" value={size} onValueChange={(v) => v && setSize(v)}>{['S', 'M', 'L', 'XL'].map((s) => <GlassToggleGroupItem key={s} value={s} disabled={s === 'XL'}>{s}</GlassToggleGroupItem>)}</GlassToggleGroup>
          <div className="flex items-center gap-3"><GlassNumberInput aria-label="Quantity" min={1} max={9} value={n} onValueChange={setN} /><GlassActionButton pendingLabel="Adding" successLabel="Added" resetAfter={1500} onAction={async () => { await wait(600); add(p, n) }}>Add to cart</GlassActionButton></div>
          <GlassTabs aria-label="More" value={tab} onValueChange={setTab} options={[{ value: 'about', label: 'About' }, { value: 'care', label: 'Care' }, { value: 'reviews', label: 'Reviews' }]} />
          <p>{{ about: 'Cut in Porto from cloth woven in the same valley.', care: 'Wash cold and dry in the shade.', reviews: 'Ana: I wear it every day.' }[tab]}</p>
          <GlassAccordion className="w-full"><GlassAccordionList><GlassAccordionItem value="ship"><GlassAccordionTrigger>Shipping</GlassAccordionTrigger><GlassAccordionContent>Two to four days, free from $80.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="back"><GlassAccordionTrigger>Returns</GlassAccordionTrigger><GlassAccordionContent>Thirty days, at our cost.</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>
        </div>
      </main>}
    </div>
  )
}
