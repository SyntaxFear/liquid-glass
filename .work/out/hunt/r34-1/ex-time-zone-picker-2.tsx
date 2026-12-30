'use client'

import { useState } from 'react'

import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'

// The same zones in a Multi Select: where a team is.
export default function Demo() {
  const [team, setTeam] = useState(['Asia/Tbilisi', 'Europe/London'])
  const zones = useTimeZoneOptions({ chosen: team })
  return (
    <div className="flex h-[28rem] w-full items-start justify-center">
      <GlassField name="team" className="w-80">
        <GlassFieldLabel>Where your team is</GlassFieldLabel>
        <GlassMultiSelect {...zones} value={team} onValueChange={setTeam} empty="No time zone found" className="w-full" />
      </GlassField>
    </div>
  )
}
