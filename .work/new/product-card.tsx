import { useState } from 'react'
import { GlassProductCard, type GlassProductCardProps } from '@/components/liquid-glass/glass-product-card'
import { GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const w = (typeof window === "undefined" ? {} : window) as any
const PIC = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path fill="#2b7a99" d="M0 0h200v200H0z"/></svg>')}`
const pic = <GlassImage src={PIC} alt="A blue square" />

export const Basic = () => <GlassProductCard title="Enamel mug" description="Sea blue" href="#mug" media={pic} badge="New" price={24} originalPrice={32} currency="EUR" rating={4.6} ratingCount={128} onAdd={() => {}} />
export const Many = () => (
  <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
    {Array.from({ length: 60 }, (_, i) => (
      <li key={i} className="flex">
        <GlassProductCard title={i % 7 ? `Thing ${i}` : 'A thing with a name that is a good deal longer than the others'} href={`#${i}`} media={pic} price={i * 3.5} originalPrice={i % 3 ? undefined : 400} rating={i % 2 ? 4 : undefined} ratingCount={i} soldOut={i % 5 === 0} onAdd={() => {}} />
      </li>
    ))}
  </ul>
)
export const Empty = () => <GlassProductCard title="Something" price={null} />
export const Long = () => <GlassProductCard title="Donaudampfschifffahrtsgesellschaftskapitänsmützenhalterung كوب من المينا الأزرق 🫖" description="Verylongwordwithoutanyspacesinitatallthatgoesonandonandon" badge="A badge that is far too long for its picture" media={pic} price={123456789.99} originalPrice={987654321.5} currency="IDR" rating={3.123} ratingCount={1234567} addLabel="In den sehr großen Einkaufswagen legen" onAdd={() => {}} />
/** Driven from the test: window.use({…}). */
export function Driven() {
  const [p, set] = useState<Partial<GlassProductCardProps>>({ price: 24 })
  const [n, again] = useState(0)
  if (typeof window !== 'undefined') Object.assign(w, { use: (o: object) => set((x) => ({ ...x, ...o })), again: () => again((n) => n + 1) })
  return (
    <form onSubmit={(e) => (e.preventDefault(), (w.sent = true))} data-n={n}>
      <GlassProductCard id="mine" data-mine="" style={{ marginTop: 7 }} title={<h3>Mug</h3>} href="#mug" media={pic} onClick={() => (w.clicks = (w.clicks ?? 0) + 1)} onAdd={() => { w.adds = (w.adds ?? 0) + 1; return w.answer?.() }} className="w-60 rounded-[20px]" {...p}>
        <button type="button" data-mine-inside="" onClick={() => (w.inside = true)}>Colour</button>
      </GlassProductCard>
    </form>
  )
}
export const Router = () => <GlassProductCard title={<h3><a href="#own" onClick={() => (w.own = true)}>Own link</a></h3>} media={pic} price={9} onAdd={() => {}} className="max-w-60" />
export const Row = () => (
  <div className="flex w-full max-w-3xl gap-3">
    <GlassProductCard title="One" price={89} media={pic} onAdd={() => {}} />
    <GlassProductCard title="Two" description="With a line that is long enough to need two or three of them here" price={42} originalPrice={56} media={pic} onAdd={() => {}} />
    <GlassProductCard title="Three" price={4.5} rating={5} media={pic} actions={<button type="button">Mine</button>} />
  </div>
)
export const Glass = () => <div style={{ background: '#f2c14e', padding: 30 }}><GlassProductCard variant="glass" title="Tent" description="Quiet words" href="#t" price={249} originalPrice={300} media={pic} rating={4} ratingCount={3} onAdd={() => {}} className="w-64" /></div>
export const InPane = () => (
  <GlassDialog>
    <GlassDialogTrigger>Open</GlassDialogTrigger>
    <GlassDialogContent>
      <GlassDialogTitle>Shop</GlassDialogTitle>
      <GlassProductCard title="Mug" href="#m" price={3} media={pic} onAdd={() => (w.adds = (w.adds ?? 0) + 1)} />
    </GlassDialogContent>
  </GlassDialog>
)
