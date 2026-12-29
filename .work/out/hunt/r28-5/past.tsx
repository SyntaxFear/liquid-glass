import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
const S = ['2027-01-02T09:00', '2027-01-03T09:00', '2027-01-06T09:00', '2027-01-07T10:00', '2027-03-02T09:00']
export const Min = () => { const [v, set] = useState<string | null>(null); return <div><output>{v}</output><GlassBookingSlots aria-label="Visit" today="2027-01-05" min="2027-01-05" max="2027-02-28" slots={S} value={v} onValueChange={set} /></div> }
export const Fetched = () => <GlassBookingSlots aria-label="Visit" today="2027-01-05" min="2027-01-05" onMonthChange={() => {}} slots={S.slice(0, 4)} />
