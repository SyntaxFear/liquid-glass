import { useEffect, useState } from 'react'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (w[k] = [...(w[k] ?? []), v])
const useBusy = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 100); return () => clearInterval(t) }, []); return n }
const I = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor" /></svg>
export function Rad() {
  useBusy(); const [dlg, sd] = useState(false); const [n, set] = useState(5); w.n = set
  return <div style={{ padding: 200 }}><GlassRadialMenu label="Add" items={Array.from({ length: n }, (_, i) => ({ label: 'Item ' + i, icon: I, disabled: i === 3, onSelect: () => { log('sel', i); if (i === 1) sd(true) } }))} onOpenChange={(o) => log('open_', o)} /><button>after</button>
    <GlassDialog open={dlg} onOpenChange={sd}><GlassDialogContent><GlassDialogTitle>Dlg</GlassDialogTitle></GlassDialogContent></GlassDialog></div>
}
/** A deck that throws away what was swiped: the first of the list is always on top. */
export function Deck() {
  const [c, set] = useState(['A', 'B', 'C', 'D', 'E'])
  return <GlassCardStack aria-label="Deck" className="h-40 w-60" value={0} onValueChange={() => set((x) => x.slice(1))}>{c.map((x) => <p key={x}>card {x}</p>)}</GlassCardStack>
}
export function DeckOwn() {
  const [c, set] = useState(['A', 'B', 'C', 'D', 'E'])
  return <GlassCardStack aria-label="Deck" className="h-40 w-60" onValueChange={() => set((x) => x.slice(1))}>{c.map((x) => <p key={x}>card {x}</p>)}</GlassCardStack>
}
export function Stack() {
  useBusy(); const [t, st] = useState(['', '', '', '']); const [v, sv] = useState(0); w.sv = sv; const [n, set] = useState(4); w.many = set
  return <><output data-v="">{v}</output><GlassCardStack aria-label="S" className="h-40 w-60" value={v} onValueChange={(x) => { log('val', x); setTimeout(() => sv(x), w.late ?? 0) }}>{Array.from({ length: n }, (_, i) => <div key={i}><p>card {i}</p><input aria-label={'f' + i} value={t[i] ?? ''} onChange={(e) => st((all) => all.map((o, k) => (k === i ? e.target.value : o)))} /></div>)}</GlassCardStack></>
}
export function Same() { return <GlassCardStack aria-label="S" className="h-40 w-60">{[{ id: 'a', t: 1 }, { id: 'b', t: 2 }, { id: 'a', t: 3 }, { id: 'c', t: 4 }].map((x) => <p key={x.id}>card {x.t}</p>)}</GlassCardStack> }
const START: GlassShoppingCartItem[] = [{ id: 'm', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2, max: 9 }, { id: 't', title: 'Tray', price: 0.1, quantity: 3 }, { id: 'x', title: 'Rechtsschutzversicherungsgesellschaftenüberweisung', price: null, quantity: null as never, soldOut: undefined }, { id: 'g', title: 'Gift 🎁', price: 0, originalPrice: 5 }]
export function Cart() {
  useBusy(); const [items, set] = useState(START); w.items = set; w.START = START
  return <GlassShoppingCart className="max-w-sm" items={items.map((x) => ({ ...x }))} adjustments={[{ label: 'Delivery', amount: 4.5 }, { label: 'Code', amount: -2 }]}
    onQuantityChange={(id, q) => { log('q', [id, q]); setTimeout(() => set((all) => all.map((x) => (x.id === id ? { ...x, quantity: Math.min(q, w.stock ?? 99) } : x))), w.late ?? 0) }}
    onRemove={async (id) => { log('rm', id); await new Promise((d) => setTimeout(d, 300)); if (w.bad) throw new Error('no'); set((all) => all.filter((x) => x.id !== id)) }} onCheckout={async () => { log('pay', 1); await new Promise((d) => setTimeout(d, 400)); if (w.bad) throw new Error('no'); set([]) }} />
}
export function CartWide() { return <div className="w-60"><GlassShoppingCart items={START} currency="JPY" adjustments={[]} onCheckout={() => {}} onQuantityChange={() => {}} onRemove={() => {}} /></div> }
export function Isle() { return <GlassDynamicIsland activities={[{ id: 'a', label: 'Timer', trailing: '4:32', content: <button>stop</button> }]} /> }
export function Hid() { const [on, set] = useState(false); w.show = set; return <div style={{ display: on ? undefined : 'none' }}><GlassDynamicIsland activities={[{ id: 'a', label: 'Timer', trailing: '4:32', content: <button>stop</button> }, { id: 'b', label: 'Song', leading: I, content: 'b' }]} /><GlassCardStack aria-label="S" className="h-40 w-60"><p>1</p><p>2</p></GlassCardStack></div> }
