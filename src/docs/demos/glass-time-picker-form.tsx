import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'First', value: '10:00' },
  { label: 'Lunch', value: '12:30' },
  { label: 'Last', value: '17:45' },
]

// Opening hours: the list has every quarter of an hour from `min` to `max`, and a time that is typed outside
// them is refused. Press Book with nothing in it, or after typing 8:00 in the morning.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[30rem] w-72 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Haircut with Amara</GlassFieldLabel>
        <GlassTimePicker required min="10:00" max="17:45" step={15} presets={presets} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>From ten to a quarter to six.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open at ten.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">The last visit is at a quarter to six.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">
          {booked ? `Booked for ${booked}` : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
