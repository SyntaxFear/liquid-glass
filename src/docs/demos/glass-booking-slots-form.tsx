import { useState } from 'react'

import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const CLASSES = [
  { value: '2026-10-19T07:00', label: '7:00 · 6 places left' },
  { value: '2026-10-19T12:15', label: '12:15 · full', disabled: true },
  { value: '2026-10-19T18:30', label: '18:30 · 2 places left' },
  { value: '2026-10-21T07:00', label: '7:00 · 9 places left' },
  { value: '2026-10-21T18:30', label: '18:30 · 1 place left' },
  { value: '2026-10-23T12:15', label: '12:15 · 4 places left' },
]

// Classes, where the time alone says too little: each has words of its own, and a full one is struck
// through. Press Book with none chosen: the form asks for one.
export default function Demo() {
  const [booked, setBooked] = useState(false)
  return (
    <form
      className="flex w-[36rem] max-w-full flex-col gap-4"
      onChange={() => setBooked(false)}
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(true)
      }}
    >
      <GlassField name="class">
        <GlassFieldLabel>Yoga for beginners</GlassFieldLabel>
        <GlassBookingSlots required today="2026-10-16" slots={CLASSES} className="w-full">
          Times are in Lisbon. A class takes an hour.
        </GlassBookingSlots>
        <GlassFieldError match="valueMissing">Choose a class.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {booked ? 'Booked' : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
