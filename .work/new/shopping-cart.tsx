import { useState } from 'react'
import { GlassShoppingCart, type GlassShoppingCartItem, type GlassShoppingCartProps } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassInputGroup, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const w = (typeof window === 'undefined' ? {} : window) as any
const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#2b7a99" d="M0 0h64v64H0z"/></svg>')}`
const pic = <GlassImage src={PIC} alt="" />
const three: GlassShoppingCartItem[] = [
  { id: 'a', title: 'Mug', description: 'Blue', media: pic, price: 24, originalPrice: 32, quantity: 2, href: '#mug' },
  { id: 'b', title: 'Lamp', price: 89.5, max: 3 },
  { id: 'c', title: 'Book', price: 0.1, quantity: 3 },
]

/** Keeps its own list. `window.use({…})` changes the props, `window.put(list)` the list, `window.late` answers later. */
function Kept({ start, children, ...more }: { start: GlassShoppingCartItem[] } & Partial<GlassShoppingCartProps>) {
  const [items, setItems] = useState(start)
  const [p, set] = useState<Partial<GlassShoppingCartProps>>({})
  const change = (f: (all: GlassShoppingCartItem[]) => GlassShoppingCartItem[]) => (w.late ? setTimeout(() => setItems(f), w.late) : setItems(f))
  Object.assign(w, { use: (o: object) => set((x) => ({ ...x, ...o })), put: setItems })
  return (
    <form onSubmit={(e) => (e.preventDefault(), (w.sent = true))}>
      <GlassShoppingCart
        items={items}
        onQuantityChange={(id, quantity) => { (w.told ??= []).push([id, quantity]); if (!w.refuse) change((all) => all.map((one) => (one.id === id ? { ...one, quantity } : one))) }}
        onRemove={(id) => { (w.gone ??= []).push(id); const take = () => change((all) => all.filter((one) => one.id !== id)); return w.ask ? w.ask().then(take) : take() }}
        {...more}
        {...p}
      >
        {children}
      </GlassShoppingCart>
    </form>
  )
}
export const Basic = () => <Kept start={three} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onCheckout={() => { w.paid = (w.paid ?? 0) + 1; return w.pay?.() }} className="max-w-sm" />
export const Many = () => <Kept start={Array.from({ length: 120 }, (_, i) => ({ id: `${i}`, title: `Thing ${i}`, price: i, media: i % 2 ? pic : undefined, soldOut: i % 9 === 0 }))} onCheckout={() => {}} className="max-h-96 max-w-sm" />
export const Empty = () => <GlassShoppingCart items={[]} onCheckout={() => {}} />
export const Long = () => (
  <Kept
    start={[{ id: 'x', title: 'Donaudampfschifffahrtsgesellschaftskapitänsmützenhalterung كوب 🫖', description: 'Verylongwordwithoutanyspacesinitatallthatgoesonandonandon', media: pic, price: 98765432.1, originalPrice: 123456789, quantity: 999 }]}
    currency="IDR"
    adjustments={[{ label: 'Einfuhrumsatzsteuerausgleichsbetragsverordnung', amount: 123456789.12 }, { label: 'Not known', amount: null }]}
    title="Der sehr große Einkaufswagen mit einem langen Namen"
    onCheckout={() => {}}
  >
    <GlassInputGroup variant="soft" className="w-full"><GlassInputGroupInput aria-label="Code" /></GlassInputGroup>
  </Kept>
)
export const Read = () => <GlassShoppingCart title="Your order" items={three} adjustments={[{ label: 'Same', amount: 1 }, { label: 'Same', amount: 2, id: 's' }]} actions={<a href="#pay">Pay</a>} />
export const Tall = () => <Kept start={three} onCheckout={() => {}} className="h-80 w-80" />
export const Bare = () => (
  <GlassSheet side="right">
    <GlassSheetTrigger>Open</GlassSheetTrigger>
    <GlassSheetContent><GlassSheetTitle>Cart</GlassSheetTitle><GlassSheetBody><Kept start={three} variant="bare" title={null} aria-label="Cart" onCheckout={() => {}} /></GlassSheetBody></GlassSheetContent>
  </GlassSheet>
)
