import { useState } from 'react'
import { GlassTicket, type GlassTicketProps } from '@/components/liquid-glass/glass-ticket'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'

const w = (typeof window === 'undefined' ? {} : window) as any
const details = [{ label: 'Date', value: '14 Feb' }, { label: 'Doors', value: '19:30' }, { label: 'Seat', value: 'C 12' }]
export const Basic = () => <GlassTicket title="Night of the Tides" description="Harbour Hall" details={details} code="https://hall.example/t/1" number="NT-1" />
export const Many = () => (
  <ul className="grid w-full gap-3 sm:grid-cols-2">
    {Array.from({ length: 40 }, (_, i) => (
      <li key={i}><GlassTicket title={`Seat ${i}`} details={details.slice(i % 4)} code={i % 3 ? `t/${i}` : undefined} number={i % 5 ? `NT-${i}` : undefined} status={(['valid', 'used', 'expired', 'cancelled'] as const)[i % 4]} className="h-full" /></li>
    ))}
  </ul>
)
export const Empty = () => <GlassTicket title="Something" />
export const Long = () => (
  <GlassTicket
    title="Donaudampfschifffahrtsgesellschaftskapitänsmützenhalterung كوب من المينا الأزرق 🫖"
    description="Verylongwordwithoutanyspacesinitatallthatgoesonandonandon"
    details={[{ label: 'Versandkostenfreiheitsgarantienummer', value: 'AVERYLONGVALUETHATGOESONANDON' }, ...details, ...details]}
    code={'https://hall.example/' + 'x'.repeat(400)}
    number="NT-AVERYLONGNUMBERTHATNOBODYWOULDEVERREADALOUD"
    status="cancelled"
    labels={{ cancelled: 'Leider wurde diese Vorstellung abgesagt' }}
  />
)
export function Driven() {
  const [p, set] = useState<Partial<GlassTicketProps>>({})
  if (typeof window !== 'undefined') Object.assign(w, { use: (o: object) => set((x) => ({ ...x, ...o })) })
  return (
    <form onSubmit={(e) => (e.preventDefault(), (w.sent = true))}>
      <GlassTicket id="mine" data-mine="" style={{ marginTop: 7 }} title={<h3>Show</h3>} details={details} code="https://hall.example/t/1" number="NT-1" className="w-[500px] rounded-[14px]" {...p}>
        <GlassSoftButton onClick={() => (w.way = true)}>Show the way</GlassSoftButton>
      </GlassTicket>
    </form>
  )
}
export const NoStub = () => <div style={{ background: '#2b7a99', padding: 30 }}><GlassTicket title="No stub" details={details} variant="glass" /></div>
export const Glass = () => <div style={{ background: '#f2c14e', padding: 30 }}><GlassTicket variant="glass" title="Show" description="Quiet" details={details} code="a" number="NT-1" status="used" /></div>
export const InPane = () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Your ticket</GlassDialogTitle><GlassTicket title="Show" details={details} code="a" number="NT-1" /></GlassDialogContent></GlassDialog>
