'use client'

import { useState } from 'react'

import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'

/** What the clocks there say at noon in Greenwich. */
const there = (day: string, zone: string) => new Intl.DateTimeFormat('en', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(new Date(`${day}T12:00:00Z`))

// Choose a day in January, then one in July: Berlin goes from GMT+1 to GMT+2 in the list, because `date` is
// the day whose summer time counts.
export default function Demo() {
  const [day, setDay] = useState<string | null>('2027-07-01')
  const [zone, setZone] = useState<string | null>('Europe/Berlin')
  return (
    <div className="mx-auto flex min-h-[28rem] w-full max-w-72 flex-col gap-6">
      <GlassField name="day">
        <GlassFieldLabel>Day of the call</GlassFieldLabel>
        <GlassDatePicker value={day} onValueChange={setDay} className="w-full" />
      </GlassField>
      <GlassField name="zone">
        <GlassFieldLabel>Where they are</GlassFieldLabel>
        <GlassTimeZonePicker date={day ?? undefined} suggested={['Europe/Berlin', 'America/New_York', 'Asia/Tokyo']} value={zone} onValueChange={setZone} className="w-full" />
        <GlassFieldHint>{day && zone ? `Noon in Greenwich is ${there(day, zone)} there` : 'Choose a day and a zone'}</GlassFieldHint>
      </GlassField>
    </div>
  )
}
