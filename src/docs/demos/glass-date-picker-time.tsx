import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

// With `withTime` a time is typed after the date, and on a row under the calendar, which stays open for it.
// Press Book with nothing in it, or with a date in September: the field shakes and says what is wrong. A
// Sunday cannot be chosen, and one that is typed is refused.
export default function Demo() {
  const [booked, setBooked] = useState('')
  return (
    <form
      className="flex h-[36rem] w-80 max-w-full flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setBooked(String(new FormData(event.currentTarget).get('visit')))
      }}
    >
      <GlassField name="visit">
        <GlassFieldLabel>Visit to the studio</GlassFieldLabel>
        <GlassDatePicker required withTime defaultTime="10:30" today="2026-10-12" min="2026-10-12T09:00" max="2026-12-18T18:00" unavailable={{ weekday: [0] }} onValueChange={() => setBooked('')} className="w-full" />
        <GlassFieldHint>Monday to Saturday, until December 18.</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a day and a time.</GlassFieldError>
        <GlassFieldError match="badInput">Finish the date and the time.</GlassFieldError>
        <GlassFieldError match="rangeUnderflow">We open on October 12.</GlassFieldError>
        <GlassFieldError match="rangeOverflow">We close on December 18.</GlassFieldError>
        <GlassFieldError match="customError">We are shut on Sundays.</GlassFieldError>
      </GlassField>
      <div className="flex justify-end">
        <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
          {booked ? 'Booked' : 'Book'}
        </GlassButton>
      </div>
    </form>
  )
}
