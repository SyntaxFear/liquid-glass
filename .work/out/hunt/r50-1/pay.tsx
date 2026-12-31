import { useState } from 'react'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const W: any = window
W.said ??= []
const send = (e: any) => { e.preventDefault(); W.said.push('sent ' + JSON.stringify([...new FormData(e.currentTarget)])) }
export function Pay() {
  const [, setCard] = useState<any>(null)
  return <form onSubmit={send} className="w-full max-w-lg"><GlassField>
  <GlassFieldLabel>Card</GlassFieldLabel>
  <GlassCardInput required className="w-full" onValueChange={(card, { complete, brand }) => { W.last = JSON.stringify([card, brand, complete]); setCard(complete ? card : null) }} />
  <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
  <GlassFieldError match="customError" />
</GlassField><GlassButton type="submit">Pay</GlassButton><button type="reset">Clear</button></form>
}
export function PayAll() {
  const [v, set] = useState<any>({ number: '4242424242424242' }); W.set = set
  return <form onSubmit={send}><GlassCardInput name="cc" size="lg" brands={['visa']} marks={{ visa: <b data-v="">V!</b> }} labels={{ number: 'Kartennummer', wrongBrand: 'Nur Visa', past: 'Abgelaufen' }} value={v} onValueChange={(n) => { W.said.push(JSON.stringify(n)); set(n) }} /><button>Send</button></form>
}
export const PayRo = () => <div className="flex flex-col gap-3"><GlassCardInput readOnly defaultValue={{ number: '378282246310005', expiry: '12/34', cvc: '1234' }} /><GlassCardInput disabled aria-label="My card" defaultValue={{ number: '5555555555554444' }} /></div>
