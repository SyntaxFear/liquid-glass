import { useRef, useState } from 'react'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Spots, InDialog, InSheet, Corner } from './kit'
const IMG = <img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 9'%3E%3Cpath fill='teal' d='M0 0h9v9H0z'/%3E%3C/svg%3E" />
const T = {
  de: { items: [['Wärmflaschenbezug aus Schurwolle', 'Dunkelgrün, handgewaschen'], ['Kaffeevollautomatenreinigungstabletten', 'Sechzig Stück'], ['Notizbuch', 'Liniert']], title: 'Einkaufswagen', count: (n: number) => `${n} Artikel`, labels: { subtotal: 'Zwischensumme', total: 'Gesamtbetrag', checkout: 'Zahlungspflichtig bestellen', pending: 'Einen Augenblick', success: 'Bestellt', error: 'Erneut versuchen', remove: 'Entfernen', quantity: 'Menge', soldOut: 'Derzeit ausverkauft', empty: 'Ihr Einkaufswagen ist leer' }, ship: 'Versandkostenpauschale', cur: 'EUR' },
  ka: { items: [['მომინანქრებული ფინჯანი', 'ზღვისფერი, სამას ორმოცდაათი მილილიტრი'], ['საკითხავი ნათურა', 'წითელი'], ['უბის წიგნაკი', 'ხაზებიანი']], title: 'კალათა', count: (n: number) => `${n} ნივთი`, labels: { subtotal: 'შუალედური ჯამი', total: 'სულ გადასახდელი', checkout: 'შეკვეთის გაფორმება', pending: 'ერთი წუთით', success: 'შეკვეთილია', error: 'სცადეთ თავიდან', remove: 'წაშლა', quantity: 'რაოდენობა', soldOut: 'გაყიდულია', empty: 'თქვენი კალათა ცარიელია' }, ship: 'მიწოდება', cur: 'GEL' },
}
const lang = () => (document.documentElement.lang === 'ka' ? T.ka : T.de)
const C = ({ cls }: { cls: string }) => {
  const t = lang()
  const [items, set] = useState<GlassShoppingCartItem[]>(() => t.items.map(([title, description], i) => ({ id: `${i}`, title, description, media: IMG, price: [1240.5, 89, 6.8][i], originalPrice: i ? null : 1490, quantity: i ? 1 : 12, soldOut: i === 2 })))
  return <GlassShoppingCart className={cls} items={items} title={t.title} countLabel={t.count} labels={t.labels} currency={t.cur} adjustments={[{ label: t.ship, amount: 4.5 }]} onQuantityChange={(id, quantity) => set((a) => a.map((x) => (x.id === id ? { ...x, quantity } : x)))} onRemove={(id) => set((a) => a.filter((x) => x.id !== id))} onCheckout={() => {}} />
}
const make = (cls: string, id: string) => <C key={id} cls={cls} />
export const Sp = () => <Spots make={make} />
export const Dl = () => <InDialog make={make} />
export const Sh = () => <InSheet make={make} />
export const Co = () => <Corner make={make} />

// The server has the last word: it prices the cart anew after each change, 300 ms late, and may lower a number. What was taken out can be brought back.
type L = { id: string; title: string; price: number; quantity: number; max?: number }
export const Prog = () => {
  const [cart, setCart] = useState<L[]>([{ id: 'a', title: 'Tea', price: 5, quantity: 1, max: 6 }, { id: 'b', title: 'Pot', price: 30, quantity: 1 }, { id: 'c', title: 'Cup', price: 8, quantity: 2 }])
  const [ship, setShip] = useState<number | null>(null)
  const [gone, setGone] = useState<{ it: L; at: number } | null>(null)
  const [log, setLog] = useState<string[]>([])
  const [eur, setEur] = useState(false)
  const no = useRef(0)
  const send = (next: L[]) => { const n = ++no.current; setShip(null); return new Promise<void>((r) => setTimeout(() => { if (n === no.current) { setCart(next.map((l) => ({ ...l, price: l.id === 'a' && l.quantity >= 3 ? 4 : l.id === 'a' ? 5 : l.price }))); setShip(next.length ? 4.5 : 0) } r() }, 200)) }
  return (
    <main className="max-w-sm p-4">
      <GlassShoppingCart items={cart} currency={eur ? 'EUR' : 'USD'} adjustments={[{ label: 'Delivery', amount: ship }]}
        onQuantityChange={(id, quantity) => { setLog((l) => [...l, id + quantity]); void send(cart.map((x) => (x.id === id ? { ...x, quantity } : x))) }}
        onRemove={(id) => { const at = cart.findIndex((x) => x.id === id); setGone({ it: cart[at], at }); return send(cart.filter((x) => x.id !== id)) }}
        onCheckout={async () => { await new Promise((r) => setTimeout(r, 400)); if (eur) return false; setCart([]) }}>
        <input type="checkbox" aria-label="Euro" checked={eur} onChange={(e) => setEur(e.target.checked)} />
      </GlassShoppingCart>
      <GlassButton disabled={!gone} onClick={() => { const { it, at } = gone!; setGone(null); return send([...cart.slice(0, at), it, ...cart.slice(at)]) }}>Undo</GlassButton>
      <output>{log.join(',')}</output>
    </main>
  )
}
