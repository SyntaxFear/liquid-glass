import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTimeZonePicker, useTimeZoneOptions } from '@/components/liquid-glass/glass-time-zone-picker'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

export const Basic = () => <GlassTimeZonePicker aria-label="Time zone" date="2026-01-15" onValueChange={log('said')} />
export const Local = () => (
  <form>
    <GlassTimeZonePicker aria-label="Time zone" name="zone" defaultValue="local" onValueChange={log('said')} />
    <button type="reset">Reset</button>
  </form>
)
export const Summer = () => <GlassTimeZonePicker aria-label="Time zone" date="2026-07-01" defaultValue="Europe/Berlin" suggested={[]} />
export const Empty = () => <GlassTimeZonePicker aria-label="Time zone" zones={[]} empty="None to choose" />
export const Long = () => <GlassTimeZonePicker aria-label="Time zone" defaultValue="America/North_Dakota/New_Salem" className="w-40" />
export const German = () => <GlassTimeZonePicker aria-label="Zeitzone" locale="de" date="2026-01-15" suggested={['Europe/Vienna', 'local', 'Europe/Vienna', 'Mars/Base']} suggestedLabel="Oft gewählt" allLabel="Alle Zeitzonen" />
export const Several = () => <GlassMultiSelect aria-label="Zones" {...useTimeZoneOptions({ zones: ['Europe/London', 'Asia/Tokyo', 'Asia/Calcutta'], suggested: [] })} defaultValue={['Asia/Tokyo']} onValueChange={log('said')} />
/** Old names, an empty one, one that is not served, one no browser knows. */
export const Odd = () => (
  <div className="flex flex-col gap-3">
    <GlassTimeZonePicker aria-label="Old" value="Asia/Calcutta" name="old" onValueChange={log('old')} />
    <GlassTimeZonePicker aria-label="Alias" value="US/Eastern" />
    <GlassTimeZonePicker aria-label="Greenwich" value="Etc/UTC" />
    <GlassTimeZonePicker aria-label="Nothing" value="" />
    <GlassTimeZonePicker aria-label="Not served" defaultValue="Asia/Tokyo" zones={['Europe/Kiev', 'Europe/Rome']} />
    <GlassTimeZonePicker aria-label="No zone" defaultValue="Mars/Olympus_Mons" date="soon" />
  </div>
)
export const Refusing = () => <GlassTimeZonePicker aria-label="Time zone" value="Asia/Tokyo" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<string | null>('Asia/Tokyo')
  return <GlassTimeZonePicker aria-label="Time zone" value={value} onValueChange={(next) => void setTimeout(() => set(next), 80)} />
}
export const InForm = () => {
  const [off, setOff] = useState(false)
  w.off = setOff
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
    >
      <fieldset disabled={off}>
        <GlassField name="zone">
          <GlassFieldLabel>Time zone</GlassFieldLabel>
          <GlassTimeZonePicker required onValueChange={log('said')} />
          <GlassFieldError match="valueMissing">Choose one.</GlassFieldError>
        </GlassField>
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
export const Changing = () => {
  const [date, set] = useState('2026-01-15')
  w.day = set
  return <GlassTimeZonePicker aria-label="Time zone" date={date} defaultValue="Europe/Berlin" onValueChange={log('said')} />
}
/** What was stored from a browser that has the old names. */
export const Stored = () => {
  const [zones, set] = useState(['Asia/Calcutta', 'US/Eastern'])
  return (
    <GlassMultiSelect
      aria-label="Zones"
      {...useTimeZoneOptions({ chosen: zones })}
      value={zones}
      onValueChange={(next) => {
        log('said')(next)
        set(next)
      }}
    />
  )
}
