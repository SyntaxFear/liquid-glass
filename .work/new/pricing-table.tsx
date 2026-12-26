import { useState } from 'react'
import { GlassPricingTable, type GlassPricingTableProps } from '@/components/liquid-glass/glass-pricing-table'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const w = (typeof window === 'undefined' ? {} : window) as any
const periods = [{ value: 'month', label: 'Monthly', unit: 'a month' }, { value: 'year', label: 'Yearly −20%', unit: 'a month, paid yearly' }]
const plans = [
  { value: 'solo', title: 'Solo', description: 'For one', price: 0, unit: 'for good', features: ['1 seat', { label: 'Shared pages', included: false }] },
  { value: 'team', title: 'Team', description: 'For people who write together, in one place or in many, and who need more words here', price: { month: 15, year: 12 }, originalPrice: { year: 15 }, highlighted: true, badge: 'Most taken', features: ['10 seats', 'Shared pages'] },
  { value: 'studio', title: 'Studio', price: null, priceLabel: "Let's talk", href: '#contact', actionLabel: 'Write to us', features: ['No limit'] },
]
const compare = [{ label: 'Seats', values: { solo: 1, team: 10, studio: 'No limit' } }, { label: 'Pages' }, { label: 'Shared', values: { solo: false, team: true } }]
export const Basic = () => <GlassPricingTable plans={plans} periods={periods} onChoose={() => {}} compare={compare} />
export const Many = () => <GlassPricingTable plans={Array.from({ length: 40 }, (_, i) => ({ value: `p ${i}`, title: `Plan ${i}`, price: i * 3.5, features: i % 3 ? ['a', 'b'] : undefined, badge: i % 5 ? undefined : 'New' }))} onChoose={() => {}} compare={compare} />
export const Empty = () => <GlassPricingTable plans={[]} compare={compare} periods={periods} />
export const Long = () => (
  <GlassPricingTable
    currency="IDR"
    locale="id"
    plans={[
      { value: 'a', title: 'Donaudampfschifffahrtsgesellschaftskapitänsmützenhalterung', description: 'Verylongwordwithoutanyspacesinitatallthatgoesonandonandon', badge: 'A badge that says far too much for the small room that it has', price: 124900000, originalPrice: 224900000, highlighted: true, actionLabel: 'Pilih paket yang sangat panjang sekali ini', features: ['Versandkostenfreiheitsgarantienummernverzeichnis', 'كوب من المينا الأزرق 🫖'] },
      { value: 'b', title: 'B', price: null, priceLabel: 'Hubungikamisajaditempatkerjakamiyangindah', unit: 'x' },
      { value: 'c', title: 'C' },
    ]}
    periods={[{ value: 'm', label: 'Pembayaran bulanan' }, { value: 'y', label: 'Pembayaran tahunan hemat dua puluh persen' }]}
    compare={[{ label: 'Versandkostenfreiheitsgarantienummernverzeichnis', values: { a: 'AVERYLONGVALUETHATGOESONANDON', b: 0 } }]}
    onChoose={() => {}}
  />
)
export function Driven() {
  const [p, set] = useState<Partial<GlassPricingTableProps>>({})
  if (typeof window !== 'undefined') Object.assign(w, { use: (o: object) => set((x) => ({ ...x, ...o })), hold: () => set((x) => ({ ...x, period: 'month' })), nohold: () => set((x) => ({ ...x, period: undefined })), noask: () => set((x) => ({ ...x, onChoose: undefined })) })
  return (
    <form onSubmit={(e) => (e.preventDefault(), (w.sent = true))}>
      <GlassPricingTable
        id="mine"
        data-mine=""
        style={{ marginTop: 7 }}
        plans={plans}
        periods={periods}
        compare={compare}
        onPeriodChange={(x) => (w.periods ??= []).push(x)}
        onChoose={(plan, period) => {
          ;(w.asked ??= []).push(`${plan}/${period}`)
          return w.now ?? new Promise((yes) => Object.assign(w, { yes, no: () => yes(false) }))
        }}
        {...p}
      />
    </form>
  )
}
export const Glass = () => <div style={{ background: '#2b7a99', padding: 30 }}><GlassPricingTable variant="glass" plans={plans} periods={periods} onChoose={() => {}} currentPlan="solo" compare={compare} /></div>
export const InPane = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Plans</GlassDialogTitle><GlassPricingTable plans={plans} periods={periods} onChoose={() => {}} /></GlassDialogContent></GlassDialog>
