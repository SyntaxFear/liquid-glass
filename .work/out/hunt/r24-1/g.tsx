import { useEffect, useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCoupon } from '@/components/liquid-glass/glass-coupon'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const w = window as any
const say = (...x: unknown[]) => (w.said ??= []).push(x.join(' '))
export const Words = () => (
  <div className="grid w-[900px] grid-cols-2 gap-4">
    {['Kostenloser Versand', 'Kostenlose Lieferung', 'Livraison gratuite', 'Envío gratuito', 'Versandkostenfrei', 'Spedizione gratuita', 'Gratis verzending', 'Ücretsiz kargo', 'უფასო მიწოდება', 'Бесплатная доставка', '15 % Rabatt', 'Free delivery'].map((o) => <GlassCoupon key={o} offer={o} title={o} code="HALLO" onApply={() => wait()} />)}
  </div>
)
const day = (m: number, d: number, t: string) => `2027-0${m}-${String(d).padStart(2, '0')}T${t}`
const months: Record<string, string[]> = { '2027-01': [day(1, 12, '09:00'), day(1, 12, '10:00'), day(1, 12, '14:30'), day(1, 14, '18:00')], '2027-02': [day(2, 2, '08:00'), day(2, 3, '09:00')], '2027-03': [] }
export const Doctor = () => {
  const [slots, setSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [slot, setSlot] = useState<string | null>(null)
  const load = async (m: string) => { say('month', m); setLoading(true); await wait(); setSlots((s) => [...new Set([...s, ...(months[m] ?? [])])]); setLoading(false) }
  useEffect(() => { load('2027-01') }, [])
  return (
    <div>
      <GlassToaster />
      <GlassDialog>
        <GlassDialogTrigger>Book</GlassDialogTrigger>
        <GlassDialogContent className="max-w-2xl">
          <GlassDialogTitle>Termin</GlassDialogTitle>
          <form onSubmit={async (e) => { e.preventDefault(); const f = JSON.stringify([...new FormData(e.currentTarget)]); await wait(); say('sent', f); setSlots((s) => s.filter((x) => x !== slot)); toast('Gebucht') }}>
            <GlassField name="when"><GlassFieldLabel>Wann</GlassFieldLabel>
              <GlassBookingSlots variant={'plain' as any} required locale="de" today="2027-01-10" min="2027-01-10" max="2027-06-30" slots={slots} loading={loading} onMonthChange={load} value={slot} onValueChange={async (v) => { say('v', v); await wait(); setSlot(v) }} morningLabel="Morgens" afternoonLabel="Nachmittags" eveningLabel="Abends" empty="Nichts frei" className="w-full" /></GlassField>
            <GlassButton type="submit">Buchen</GlassButton>
          </form>
        </GlassDialogContent>
      </GlassDialog>
      <p data-s="">{String(slot)}</p>
    </div>
  )
}
export const Bill = () => {
  const [paid, setPaid] = useState(false)
  return <GlassButton onClick={() => setPaid(!paid)}>x</GlassButton>
}
void GlassReceipt
