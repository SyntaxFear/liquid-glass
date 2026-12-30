import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
const T = (d: string, h: string[]) => h.map((x) => `${d}T${x}:00`)
const db: any = { '2026-10': [...T('2026-10-16', ['09', '10', '14']), ...T('2026-10-17', ['09', '12'])], '2026-11': T('2026-11-03', ['10', '13']), '2026-12': [] }
function Bk({ own, iso, form }: any) {
  const [month, setMonth] = useState('2026-10'), [slots, setSlots] = useState<any>(db['2026-10']), [loading, setL] = useState(false), [v, setV] = useState<any>(null)
  ;(window as any).v = setV
  ;(window as any).slots = setSlots
  const go = (m: string) => { setMonth(m); setL(true); setSlots([]); setTimeout(() => { setSlots(db[m] ?? []); setL(false) }, 400) }
  const el = <GlassBookingSlots slots={slots} loading={loading} onMonthChange={go} today="2026-10-15" locale="en-US" name="t" {...(own ? { value: v, onValueChange: (x: any) => setV(iso ? x && x + ':00Z' : x) } : {})} />
  return form ? <form>{el}<button type="reset">Reset</button></form> : el
}
export const Own = () => <Bk own form />
export const Iso = () => <Bk own iso />
export const Free = () => <Bk form />
