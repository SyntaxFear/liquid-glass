import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])
const said = (v: GlassCardValue, d: unknown) => log('said')([v, d])
const whole = { number: '4242424242424242', expiry: '12/34', cvc: '123' }

export const Basic = () => <GlassCardInput onValueChange={said} />
export const Long = () => <GlassCardInput defaultValue={{ number: '6304000000000000000', expiry: '12/34', cvc: '1234' }} size="lg" labels={{ numberHint: 'Die Nummer Ihrer Kreditkarte', expiryHint: 'Monat / Jahr' }} />
export const Many = () => <div className="grid gap-3">{(['sm', 'md', 'lg'] as const).map((size) => <GlassCardInput key={size} size={size} className="w-full" defaultValue={whole} />)}</div>
export const InForm = () => {
  const [shut, setShut] = useState(false)
  w.shut = setShut
  return (
    <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}>
      <GlassField name="card" disabled={shut}>
        <GlassFieldLabel>Card</GlassFieldLabel>
        <GlassCardInput required className="w-80" onValueChange={said} />
        <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
        <GlassFieldError match="customError" />
      </GlassField>
      <button>Pay</button>
      <button type="reset">Reset</button>
    </form>
  )
}
export const Named = () => (
  <form onSubmit={(e) => { e.preventDefault(); log('sent')(Object.fromEntries(new FormData(e.currentTarget))) }}>
    <GlassCardInput name="card" defaultValue={whole} onValueChange={said} />
    <button>Pay</button>
    <button type="reset">Reset</button>
  </form>
)
/** Refuses every card that is not a Visa. */
export const Refusing = () => {
  const [card, set] = useState<GlassCardValue | null | undefined>({ number: '4242', expiry: '', cvc: '' })
  w.set = set
  return <GlassCardInput value={card} onValueChange={(v, d) => { said(v, d); if (!v.number || v.number[0] === '4') set(v) }} />
}
export const Late = () => {
  const [card, set] = useState<GlassCardValue>({ number: '', expiry: '', cvc: '' })
  return <GlassCardInput value={card} onValueChange={(v) => setTimeout(() => set(v), 80)} />
}
export const Brands = () => <GlassCardInput brands={['visa']} marks={{ visa: <b data-mark="">V</b> }} onValueChange={said} />
export const Off = () => <><GlassCardInput disabled defaultValue={whole} /><GlassCardInput readOnly defaultValue={whole} onValueChange={said} /></>
export const Own = () => <GlassCardInput ref={(el) => void (w.input = el)} id="mine" data-mine="" aria-label="The card" aria-describedby="hint" className="w-60" onKeyDown={() => log('downs')(1)} />
/** Wrong on glass, light or dark. */
export const Wrong = () => (
  <form onSubmit={(e) => e.preventDefault()}>
    <GlassPanel className="w-72 p-5">
      <GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required defaultValue={{ number: '4242424242424241', expiry: '01/24', cvc: '1' }} className="w-full" /><GlassFieldError /></GlassField>
      <button>Save</button>
    </GlassPanel>
  </form>
)
/** Nineteen digits, on two lines and on one. */
export const Nineteen = () => <div className="grid gap-3">{[288, 400, 420, 434, 442, 446, 448, 464, 480, 488, 512].flatMap((width) => (['sm', 'md', 'lg'] as const).map((size) => <div key={width + size} data-at={`${width} ${size}`} style={{ width }}><GlassCardInput size={size} defaultValue={{ ...whole, number: '6212345678900000003' }} className="w-full" /></div>))}</div>
/** The words come in another language while they stand. */
export const Relabel = () => {
  const [number, set] = useState('Check it')
  w.words = set
  return <form onSubmit={(e) => e.preventDefault()}><GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required defaultValue={{ number: '4242424242424241', expiry: '12/34', cvc: '123' }} labels={{ wrongNumber: number }} className="w-72" /><GlassFieldError hideAfter={0} /></GlassField><button>Save</button></form>
}
/** The longest names of brands in the narrowest places. */
export const Narrow = () => (
  <div className="grid gap-3">
    {[248, 256, 288, 320].flatMap((width) => ['4242424242424242', '5555555555554444', '378282246310005', '6200000000000005'].flatMap((number) => (['sm', 'md', 'lg'] as const).map((size) => <div key={width + number + size} data-at={`${width} ${number[0]} ${size}`} style={{ width }}><GlassCardInput size={size} defaultValue={{ ...whole, number }} className="w-full" /></div>)))}
  </div>
)
/** Each size at the width it has of itself. */
export const Itself = () => <div className="grid gap-3">{(['sm', 'md', 'lg'] as const).map((size) => <GlassCardInput key={size} size={size} defaultValue={{ ...whole, number: '6212345678900000003' }} />)}</div>
/** Beside a phone number, which has parts of its own at its edges. */
export const WithPhone = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Pay</GlassDialogTitle><div className="grid gap-3"><GlassCardInput defaultValue={whole} className="w-full" /><GlassPhoneInput defaultCountry="GE" className="w-full" /></div></GlassDialogContent></GlassDialog>
