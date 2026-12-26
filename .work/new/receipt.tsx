import { useState } from 'react'
import { GlassReceipt, type GlassReceiptProps } from '@/components/liquid-glass/glass-receipt'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { SURFACE_CARD } from '@/components/liquid-glass/glass-surface'

const w = (typeof window === 'undefined' ? {} : window) as any
const items = [
  { id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 },
  { id: 'lamp', title: 'Reading lamp', price: 89.5 },
]
export const Basic = () => <GlassReceipt title="North & Pine" description="12 Harbour Street" details={[{ label: 'Order', value: 'NP-20417', copy: true }]} items={items} adjustments={[{ label: 'Delivery', amount: 4.5 }]} payments={[{ label: 'Visa 4242', amount: 142 }]} code="https://shop.example/r/1">Thank you</GlassReceipt>
export const Many = () => <GlassReceipt title="Many" items={Array.from({ length: 120 }, (_, i) => ({ id: `${i}`, title: i % 9 ? `Thing ${i}` : 'A thing with a name that is a good deal longer than the others', price: i * 1.1, quantity: (i % 4) + 1 }))} payments={Array.from({ length: 3 }, () => ({ label: 'Gift card', amount: 10 }))} />
export const Empty = () => <GlassReceipt title="Nothing" items={[]} />
export const Long = () => (
  <GlassReceipt
    title="Donaudampfschifffahrtsgesellschaftskapitänsmützenhalterungsladen"
    description={'كوب من المينا الأزرق 🫖\nSecond line'}
    details={[{ label: 'Versandkostenfreiheitsgarantienummer', value: 'AVERYLONGNUMBERTHATNOBODYWOULDEVERREADALOUD', copy: true }]}
    items={[{ id: 'a', title: 'Verylongwordwithoutanyspacesinitatallthatgoesonandonandon', description: 'Verylongwordwithoutanyspacesinitatallthatgoesonandonandon', price: 123456789.99, quantity: 1234 }]}
    adjustments={[{ label: 'Umsatzsteuerausgleichszahlung', amount: 98765432.1 }]}
    currency="IDR"
    code="https://shop.example/r/1"
  >
    Verylongwordwithoutanyspacesinitatallthatgoesonandonandon
  </GlassReceipt>
)
export function Driven() {
  const [p, set] = useState<Partial<GlassReceiptProps>>({})
  if (typeof window !== 'undefined') Object.assign(w, { use: (o: object) => set((x) => ({ ...x, ...o })) })
  return (
    <form onSubmit={(e) => (e.preventDefault(), (w.sent = true))}>
      <GlassReceipt id="mine" data-mine="" style={{ marginTop: 7 }} title="Shop" details={[{ label: 'Order', value: 'NP-1', copy: true }]} items={items} className="w-96" {...p} />
    </form>
  )
}
export const Two = () => <div className="flex items-start gap-4"><GlassReceipt title="One" items={items} /><GlassReceipt title="Two" items={items} payments={[{ label: 'Cash', amount: 200 }]} className="flex-1" /></div>
export const InCard = () => <div style={{ background: '#2b7a99', padding: 30 }}><GlassCard {...SURFACE_CARD} className="w-80 rounded-[28px] p-5"><GlassReceipt variant="bare" title="Bare" items={items} /></GlassCard></div>
export const OnGlass = () => <div style={{ background: '#2b7a99', padding: 30 }}><GlassCard {...SURFACE_CARD} className="w-96 rounded-[28px] p-5"><GlassReceipt title="Paper on glass" items={items} className="w-full" /></GlassCard></div>
export const Below = () => <div style={{ paddingTop: 1500 }}><GlassReceipt title="Below" items={items} code="x" /></div>
export const Quiet = () => <GlassReceipt title="Quiet" items={items} prints={false} />
