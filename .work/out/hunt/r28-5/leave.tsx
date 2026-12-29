import { useState } from 'react'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'

const S = ['2026-10-19T07:00', '2026-10-19T12:15', '2026-10-19T18:30', '2026-10-21T07:00', '2026-10-21T18:30']
const Input = () => <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
/** The docs page's own form, with a name asked for after the time. */
export const DocsForm = () => { const [booked, setBooked] = useState(false); return (
  <form className="flex w-[36rem] max-w-full flex-col gap-4" onChange={() => setBooked(false)} onSubmit={(event) => { event.preventDefault(); setBooked(true) }}>
    <GlassField name="class"><GlassFieldLabel>Yoga</GlassFieldLabel><GlassBookingSlots required today="2026-10-16" slots={S} className="w-full">Lisbon.</GlassBookingSlots><GlassFieldError match="valueMissing">Choose a class.</GlassFieldError></GlassField>
    <Input /><GlassButton type="submit">{booked ? 'Booked' : 'Book'}</GlassButton></form>) }
export const KitForm = () => { const [slot, set] = useState<string | null>(null); return (
  <GlassForm className="grid w-[36rem] max-w-full gap-4" onSubmit={() => {}}><GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots required today="2026-10-16" slots={S} value={slot} onValueChange={set} className="w-full" /></GlassField><Input /><GlassFormSubmit>Book</GlassFormSubmit></GlassForm>) }
export const FieldOnly = () => <div className="grid w-[36rem] max-w-full gap-4"><GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots today="2026-10-16" slots={S} className="w-full" /></GlassField><Input /></div>
export const Bare = () => <div className="grid w-[36rem] max-w-full gap-4"><GlassBookingSlots aria-label="When" today="2026-10-16" slots={S} className="w-full" /><Input /></div>
export const WithSelect = () => { const [slot, set] = useState<string | null>(null); return <GlassForm className="grid w-[36rem] max-w-full gap-4" onSubmit={() => {}}><GlassField name="n"><GlassFieldLabel>People</GlassFieldLabel><GlassSelect className="w-60" options={['One', 'Two', 'Three'].map((x) => ({ value: x, label: x }))} /></GlassField><GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots today="2026-10-16" slots={S} value={slot} onValueChange={set} className="w-full" /></GlassField></GlassForm> }
export const Far = () => <div className="grid w-[36rem] max-w-full gap-4"><GlassField name="slot"><GlassFieldLabel>When</GlassFieldLabel><GlassBookingSlots today="2026-10-16" slots={S} className="w-full" /></GlassField><div className="h-[3000px]">Words</div></div>
