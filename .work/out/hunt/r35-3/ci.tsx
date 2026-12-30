import { useState } from 'react'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
/** Checkout: the form elsewhere, a reset, marks as nodes. */
export const Out = () => <div className="p-4"><form id="pay" onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget)]) }}><button>Pay</button><button type="reset">Reset</button></form>
  <GlassField name="c" className="w-full max-w-xs"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput form="pay" name="card" required marks={{ visa: <img alt="Visa" width={32} height={20} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E" />, mastercard: null, amex: '' }} onValueChange={(v) => say(v)} className="w-full" /><GlassFieldError /></GlassField></div>
export const Flip = () => <div className="p-4"><GlassFlipCard aria-label="Card" className="h-48 w-80 p-5" front={<p>Front</p>} back={<GlassCardInput aria-label="Number" className="w-full" onValueChange={(v) => say(v)} />} /><GlassPanel className="mt-4 p-5"><GlassCardInput className="w-full" defaultValue={{ number: '4242424242424242', expiry: '12/34', cvc: '123' }} /></GlassPanel></div>
