import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
const S = ['2026-10-16T09:00', '2026-10-16T09:30']
// As the page has it: "Called with the time that was pressed", `(value: string) => void`.
export const Plain = () => { const [at, set] = useState(''); return <form><GlassBookingSlots name="when" aria-label="Visit" slots={S} onValueChange={(value) => set(value.slice(11))} /><p id="at">{at}</p><button type="reset">Reset</button></form> }
export const Kept = () => { const [v, set] = useState<string | null>(null); return <form><GlassBookingSlots name="when" aria-label="Visit" slots={S} value={v} defaultValue={null} onValueChange={set} /><p id="at">{v}</p><button type="reset">Reset</button></form> }
