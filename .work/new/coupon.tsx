import { useState } from 'react'
import { GlassCoupon, type GlassCouponProps } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const w = (typeof window === 'undefined' ? {} : window) as any

export const Basic = () => <GlassCoupon offer="20% off" title="Your first order" description="On everything but gift cards" code="HELLO20" expires="2099-01-31" onApply={() => {}} />
export const Many = () => (
  <ul className="grid w-full gap-3 sm:grid-cols-2">
    {Array.from({ length: 40 }, (_, i) => (
      <li key={i}>
        <GlassCoupon offer={i % 4 ? `${i}% off` : 'Free delivery'} title={i % 7 ? `Coupon ${i}` : 'A coupon with a name that is a good deal longer than the others'} code={i % 3 ? `CODE${i}` : undefined} expires={i % 5 ? '2099-01-31' : '2020-01-31'} onApply={i % 2 ? () => {} : undefined} className="h-full" />
      </li>
    ))}
  </ul>
)
export const Empty = () => <GlassCoupon offer="Free" title="Something" />
export const Long = () => (
  <GlassCoupon offer="Versandkostenfreiheitsgarantie" title="Donaudampfschifffahrtsgesellschaftskapitänsmützenhalterung كوب من المينا الأزرق 🫖" description="Verylongwordwithoutanyspacesinitatallthatgoesonandonandon" code="AVERYLONGCODETHATNOBODYWOULDEVERTYPEBYHANDBUTTHEREITIS" expires="2099-12-31" applyLabel="In den sehr großen Einkaufswagen legen" successLabel="Wurde erfolgreich angewendet" onApply={() => {}} />
)
/** Driven from the test: window.use({…}). */
export function Driven() {
  const [p, set] = useState<Partial<GlassCouponProps>>({})
  if (typeof window !== 'undefined') Object.assign(w, { use: (o: object) => set((x) => ({ ...x, ...o })) })
  return (
    <form onSubmit={(e) => (e.preventDefault(), (w.sent = true))}>
      <GlassCoupon
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        offer="$5 off"
        title={<h3>Spring</h3>}
        code="SPRING5"
        onApply={(code) => ((w.asked ??= []).push(code), w.answer?.())}
        onAppliedChange={(on) => (w.told ??= []).push(on)}
        className="w-96 rounded-[14px]"
        {...p}
      />
    </form>
  )
}
export const Glass = () => <div style={{ background: '#f2c14e', padding: 30 }}><GlassCoupon variant="glass" offer="20% off" title="Your first order" description="Quiet words" code="HELLO20" expires="2099-01-31" onApply={() => {}} /></div>
export const InPane = () => (
  <GlassDialog>
    <GlassDialogTrigger>Open</GlassDialogTrigger>
    <GlassDialogContent>
      <GlassDialogTitle>Coupons</GlassDialogTitle>
      <GlassCoupon offer="$5 off" title="Spring" code="SPRING5" onApply={() => (w.asked ??= []).push(1)} />
    </GlassDialogContent>
  </GlassDialog>
)
