import { useState } from 'react'

import { GlassCountryPicker, useCountryOptions } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

export const Basic = () => <GlassCountryPicker aria-label="Country" onValueChange={log('said')} />
export const Chosen = () => <GlassCountryPicker aria-label="Country" defaultValue="FR" suggested={['ge', 'TR', 'GE', 'QQ']} onValueChange={log('said')} />
export const Empty = () => <GlassCountryPicker aria-label="Country" countries={[]} empty="None to choose" />
export const Long = () => <GlassCountryPicker aria-label="Country" defaultValue="GS" className="w-40" />
export const German = () => <GlassCountryPicker aria-label="Land" locale="de" defaultValue="AT" suggested={['DE']} suggestedLabel="Oft gewählt" allLabel="Alle Länder" />
export const Several = () => <GlassMultiSelect aria-label="Countries" {...useCountryOptions({ countries: ['fr', 'DE', 'JP', 'GB'], chosen: ['JP'] })} defaultValue={['JP']} onValueChange={log('said')} />
/** `value` in small letters, an empty one, one that is not served any more, one that is no country. */
export const Odd = () => (
  <div className="flex flex-col gap-3">
    <GlassCountryPicker aria-label="Small" value="ge" onValueChange={log('small')} name="small" />
    <GlassCountryPicker aria-label="Nothing" value="" />
    <GlassCountryPicker aria-label="Not served" defaultValue="FR" countries={['DE', 'IT']} onValueChange={log('left')} />
    <GlassCountryPicker aria-label="No country" defaultValue="QQ" />
  </div>
)
export const Refusing = () => <GlassCountryPicker aria-label="Country" value="DE" onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<string | null>('DE')
  return <GlassCountryPicker aria-label="Country" value={value} onValueChange={(next) => void setTimeout(() => set(next), 80)} />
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
        <GlassField name="country">
          <GlassFieldLabel>Country</GlassFieldLabel>
          <GlassCountryPicker required onValueChange={log('said')} />
          <GlassFieldError match="valueMissing">Choose one.</GlassFieldError>
        </GlassField>
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
export const Changing = () => {
  const [countries, set] = useState(['DE', 'FR', 'IT'])
  const [locale, speak] = useState('en')
  w.only = set
  w.speak = speak
  return <GlassCountryPicker aria-label="Country" locale={locale} countries={countries} defaultValue="FR" onValueChange={log('said')} />
}
