import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMaskedInput, type GlassMaskDetails } from '@/components/liquid-glass/glass-masked-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const said = (v: string, d: GlassMaskDetails) => log('said')([v, d])

export const Basic = () => <GlassMaskedInput aria-label="Number plate" mask="@@-###-@@" uppercase onValueChange={said} />
export const Long = () => <GlassMaskedInput aria-label="A very long serial number of a machine" mask="****-****-****-****-****-****-****-****" defaultValue="AB12CD34EF56GH78IJ90KL" uppercase start="Serial number" end="as on the plate" />
export const Many = () => (
  <div className="grid gap-3">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassMaskedInput key={size} size={size} aria-label={size} mask="SN-####-####" defaultValue="2026" className="w-full" />
    ))}
  </div>
)
export const Digits = () => <GlassMaskedInput aria-label="Tax number" mask="##-###-####" onValueChange={said} />
export const Hint = () => <GlassMaskedInput aria-label="Month" mask="##/####" placeholder="MM/YYYY" onValueChange={said} />
export const Prefix = () => <GlassMaskedInput aria-label="Serial number" mask="SN-####" onValueChange={said} />
export const Year = () => <GlassMaskedInput aria-label="Year" mask="20##" onValueChange={said} />
export const Bracket = () => <GlassMaskedInput aria-label="Area" mask="(###)" onValueChange={said} />
export const Zip = () => <GlassMaskedInput aria-label="ZIP" mask={['#####', '#####-####']} onValueChange={said} />
export const Mac = () => <GlassMaskedInput aria-label="Address" mask="hh:hh:hh" tokens={{ h: /[0-9a-f]/gi }} uppercase onValueChange={said} />
export const Literals = () => {
  const [v, set] = useState('12-3')
  w.set = set
  return <GlassMaskedInput aria-label="With" mask="##-##" literals value={v} onValueChange={(next, d) => { said(next, d); set(next) }} />
}
export const InForm = () => {
  const [shut, setShut] = useState(false)
  w.shut = setShut
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }} onReset={() => log('resets')(1)}>
      <GlassField name="plate" disabled={shut}>
        <GlassFieldLabel>Plate</GlassFieldLabel>
        <GlassMaskedInput mask="@@-###" uppercase required defaultValue="ab" onValueChange={said} />
        <GlassFieldHint>As on the car</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError>
        <GlassFieldError match="customError" />
      </GlassField>
      <button>Save</button>
      <button type="reset">Reset</button>
    </form>
  )
}
/** Refuses every text with a 7 in it. */
export const Refusing = () => {
  const [v, set] = useState<any>('12')
  w.set = set
  return <GlassMaskedInput aria-label="No 7" mask="##-##" value={v} onValueChange={(next, d) => { said(next, d); if (!next.includes('7')) set(next) }} />
}
export const Late = () => {
  const [v, set] = useState('')
  return <GlassMaskedInput aria-label="Late" mask="##-##-##-##" value={v} onValueChange={(next) => setTimeout(() => set(next), 80)} />
}
export const Changes = () => {
  const [mask, set] = useState('@@-##')
  w.set = set
  return <GlassMaskedInput aria-label="Changes" name="it" mask={mask} defaultValue="AB12" />
}
export const Off = () => <><GlassMaskedInput aria-label="Off" mask="##-##" disabled defaultValue="1234" /><GlassMaskedInput aria-label="Only read" mask="##-##" readOnly defaultValue="12" onValueChange={said} /></>
export const Own = () => <GlassMaskedInput ref={(el) => void (w.input = el)} mask="##" id="mine" data-mine="" aria-label="Mine" aria-describedby="hint" autoComplete="one-time-code" inputMode="text" className="w-60" inputClassName="tracking-wide" onKeyDown={() => log('downs')(1)} onInput={() => log('inputs')(1)} />
export const Wrong = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <GlassPanel className="w-72 p-5"><GlassField name="a"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput mask="@@-###" defaultValue="AB" className="w-full" /><GlassFieldError /></GlassField><button>Save</button></GlassPanel>
  </form>
)
/** Shapes that begin with letters or digits of their own. */
export const Typed = () => {
  const [mask, set] = useState('#')
  w.set = set
  return <GlassMaskedInput key={mask} aria-label="Typed" mask={mask} onValueChange={said} />
}
/** Two that begin differently. */
export const Fronts = () => <GlassMaskedInput aria-label="Phone" mask={['+1 (###) ###-####', '+44 #### ######']} literals onValueChange={said} />
/** Off or read-only while its text comes. */
export const Waits = () => {
  const [{ v, ...rest }, set] = useState<any>({ v: 'AB' })
  w.set = set
  return <GlassMaskedInput aria-label="Waits" name="a" mask="@@-###" value={v} onValueChange={(next) => set({ v: next })} {...rest} />
}
export const Classes = () => (
  <div className="grid w-80 gap-3">
    {['', 'font-mono', 'tracking-widest', 'text-lg', 'font-bold', 'pl-4', 'bg-yellow-200', 'text-center', 'text-end'].map((name) => (
      <GlassMaskedInput key={name} aria-label={name} mask="##-####" defaultValue="123" className="w-full" inputClassName={name} />
    ))}
  </div>
)
/** Takes no 7, in the middle either. */
export const Middle = () => {
  const [v, set] = useState('123456')
  return <GlassMaskedInput aria-label="No 7" mask="##-##-##-##" value={v} onValueChange={(next) => next.includes('7') || set(next)} />
}
export const Small = () => <GlassMaskedInput aria-label="Small" mask="hh_hh" tokens={{ h: /[0-9a-f]/ }} uppercase onValueChange={said} />
/** Phone Input has the same rule. */
export const WaitsPhone = () => {
  const [rest, set] = useState<any>({ value: '+1201' })
  w.set = set
  return <GlassPhoneInput aria-label="Phone" {...rest} onValueChange={(value: any) => set({ value })} />
}
