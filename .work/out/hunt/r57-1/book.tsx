import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
const S = [{ value: '2026-10-08T09:30', disabled: true }, { value: '2026-10-08T17:15' }, { value: '2026-10-09T10:00' }]
export const Last = () => { const [slots, set] = useState(S), [v, setV] = useState<string | null>(null); (window as any).back = () => set(S)
  return <div><GlassBookingSlots aria-label="Hearing" today="2026-10-01" slots={slots} value={v} onValueChange={(s) => { s.startsWith('2026-10-08') ? setTimeout(() => set((a) => a.map((x) => (x.value === s ? { ...x, disabled: true } : x))), 200) : setV(s) }} /><p id="blank">Blank</p></div> }
export const Gone = () => { const [slots, set] = useState(S); return <GlassBookingSlots aria-label="Hearing" today="2026-10-01" slots={slots} value={null} onValueChange={(s) => setTimeout(() => set((a) => a.filter((x) => x.value !== s)), 200)} /> }
