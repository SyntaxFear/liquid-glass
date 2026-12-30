import { useState } from 'react'
import { GlassBookingSlots, type GlassBookingSlotsProps } from '@/components/liquid-glass/glass-booking-slots'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
export { default as Basic } from '@/docs/demos/glass-booking-slots-basic'
export { default as FormDemo } from '@/docs/demos/glass-booking-slots-form'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
export const Usage = () => { const [slot, setSlot] = useState<string | null>(null); return <><GlassBookingSlots
  aria-label="Visit"
  slots={['2026-10-16T09:00', '2026-10-16T09:30', { value: '2026-10-16T10:00', disabled: true }]}
  value={slot}
  onValueChange={setSlot}
/><p id="v">{String(slot)}</p></> }
const S = ['2026-11-03T17:00', '2026-10-16T16:59', '2026-10-16T09:00', '2026-10-16T12:00', '2026-10-16T11:59', '2026-10-20T10:00', '2026-10-16T17:00', '2026-10-12T08:00']
export const Any = () => { const [p, set] = useState<Partial<GlassBookingSlotsProps>>({}); w().setP = set; return <form onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}><GlassBookingSlots key={JSON.stringify({ ...p, slots: 0, loading: 0 })} id="bs" title="t" data-x="1" onBlur={() => { w().blur = 1 }} slots={S} today="2026-10-13" onValueChange={(v) => say(v)} {...p}>Clock of Tbilisi</GlassBookingSlots><button>Send</button><button type="reset">Reset</button></form> }
export const Fetch = () => { const [s, set] = useState<string[]>(['2026-10-16T09:00']), [l, load] = useState(false); return <GlassBookingSlots aria-label="f" slots={s} loading={l} onMonthChange={(m) => { say(m); load(true); setTimeout(() => { set((s) => [...s, `${m}-05T10:00`]); load(false) }, 700) }} /> }
export const InSheet = () => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Book</GlassSheetTitle><GlassSheetBody><GlassBookingSlots variant="plain" className="w-full" aria-label="v" slots={S} /></GlassSheetBody></GlassSheetContent></GlassSheet>
