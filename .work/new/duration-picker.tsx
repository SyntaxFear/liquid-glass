import { useState } from 'react'

import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const S = 1000
const M = 60 * S
const H = 60 * M

export const Basic = () => <GlassDurationPicker aria-label="Cook for" intro={false} defaultValue={90 * M} onValueChange={log('said')} />
export const Units = () => (
  <>
    <GlassDurationPicker aria-label="a" intro={false} units={['seconds', 'minutes']} defaultValue={125 * S} />
    <GlassDurationPicker aria-label="b" intro={false} units={['days', 'hours', 'minutes', 'seconds']} defaultValue={((26 * 60 + 3) * 60 + 4) * S} />
    <GlassDurationPicker aria-label="c" intro={false} units={['minutes']} max={180 * M} step={15} defaultValue={90 * M} />
    <GlassDurationPicker aria-label="d" intro={false} units={['hours', 'seconds']} defaultValue={H + 90 * S} />
    <GlassDurationPicker aria-label="e" intro={false} units={[]} defaultValue={5 * M} />
  </>
)
/** From half an hour to two and a half. */
export const Ends = () => <GlassDurationPicker aria-label="Length" intro={false} min={30 * M} max={150 * M} step={5} defaultValue={105 * M} onValueChange={log('said')} />
/** 7 minutes among fives, 30 hours, less than nothing, no number, more than its step. */
export const Odd = () => (
  <>
    <GlassDurationPicker aria-label="a" intro={false} step={5} defaultValue={7 * M} onValueChange={log('said')} />
    <GlassDurationPicker aria-label="b" intro={false} defaultValue={30 * H} />
    <GlassDurationPicker aria-label="c" intro={false} defaultValue={-5} />
    <GlassDurationPicker aria-label="d" intro={false} defaultValue={NaN} />
    <GlassDurationPicker aria-label="e" intro={false} step={0} min={9 * M} max={5 * M} defaultValue={9 * M + 1} />
  </>
)
export const Refusing = () => <GlassDurationPicker aria-label="Cook for" intro={false} value={90 * M} onValueChange={log('said')} />
export const Late = () => {
  const [value, set] = useState<number | null>(0)
  w.put = set
  return <GlassDurationPicker aria-label="Cook for" intro={false} value={value} onValueChange={(v) => (log('said')(v), setTimeout(() => set(v), w.late ?? 250))} />
}
export const InForm = () => {
  const [shut, setShut] = useState(false)
  w.shut = setShut
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        log('sent')([...new FormData(e.currentTarget)])
      }}
      onChange={(e) => log('changes')((e.target as HTMLInputElement).name + '=' + (e.target as HTMLInputElement).value)}
    >
      <fieldset disabled={shut}>
        <GlassField name="length">
          <GlassFieldLabel>Length</GlassFieldLabel>
          <GlassDurationPicker required intro={false} />
          <GlassFieldError match="valueMissing">Say how long.</GlassFieldError>
        </GlassField>
        <GlassDurationPicker aria-label="Pause" name="pause" intro={false} defaultValue={5 * M} />
      </fieldset>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
/** Four wheels on a panel of a small phone, and days that are one or more. */
export const Small = () => (
  <>
    {(['en', 'de'] as const).map((locale) => (
      <div key={locale} style={{ width: locale === 'en' ? 248 : 300 }}>
        <GlassDurationPicker aria-label={locale} locale={locale} intro={false} className="w-full" units={['days', 'hours', 'minutes', 'seconds']} defaultValue={26 * H} />
      </div>
    ))}
    <GlassDurationPicker aria-label="days" intro={false} units={['days', 'hours']} defaultValue={24 * H} />
  </>
)
/** Steps that do not go into an hour. */
export const Uneven = () => (
  <>
    <GlassDurationPicker aria-label="seven" intro={false} step={7} max={2 * H} defaultValue={H} />
    <GlassDurationPicker aria-label="much" intro={false} step={45} min={50 * M} onValueChange={log('said')} />
  </>
)
export const Off = () => (
  <>
    <GlassDurationPicker aria-label="Off" intro={false} disabled defaultValue={90 * M} onValueChange={log('said')} />
    <GlassDurationPicker aria-label="Read" intro={false} readOnly defaultValue={90 * M} onValueChange={log('said')} />
  </>
)
export const Speech = () => (
  <>
    <GlassDurationPicker aria-label="ar" locale="ar-EG" intro={false} defaultValue={90 * M} />
    <GlassDurationPicker aria-label="de" locale="de" intro={false} units={['days', 'hours', 'minutes']} defaultValue={90 * M} />
  </>
)
export const Own = () => <GlassDurationPicker ref={(el) => void (w.root = el)} id="mine" data-mine="1" title="Mine" aria-label="Cook for" className="w-96" defaultValue={90 * M} intro={false} />
export const OnPanel = () => (
  <GlassPanel className="w-72 p-5">
    <GlassDurationPicker aria-label="Cook for" className="w-full" defaultValue={90 * M} />
  </GlassPanel>
)
export const InDialog = () => (
  <GlassDialog defaultOpen>
    <GlassDialogContent>
      <GlassDialogTitle>How long?</GlassDialogTitle>
      <GlassDurationPicker aria-label="Cook for" className="w-full" units={['hours', 'minutes', 'seconds']} defaultValue={90 * M} />
    </GlassDialogContent>
  </GlassDialog>
)
