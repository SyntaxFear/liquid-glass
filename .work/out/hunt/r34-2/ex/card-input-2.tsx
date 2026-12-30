'use client'

import { useState } from 'react'

import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'

// Narrow, it stands on two lines. The date is past: press Pay, and the form waits, says why and takes the
// caret there. Only two kinds of card are taken here. Your code would hand `card` to its payment provider;
// the form itself sends no part of it, since the input has no `name`.
export default function Demo() {
  const [card, setCard] = useState<GlassCardValue>({ number: '5555555555554444', expiry: '01/24', cvc: '321' })
  return (
    <GlassForm className="min-h-[21rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="holder">
        <GlassFieldLabel>Name on the card</GlassFieldLabel>
        <GlassInput required autoComplete="cc-name" defaultValue="Hollis Reed" className="w-full" />
        <GlassFieldError match="valueMissing">Enter the name on the card.</GlassFieldError>
      </GlassField>
      <GlassField name="card">
        <GlassFieldLabel>Card</GlassFieldLabel>
        <GlassCardInput required value={card} onValueChange={setCard} brands={['visa', 'mastercard']} className="w-full" />
        <GlassFieldError match="valueMissing">Enter your card.</GlassFieldError>
        <GlassFieldError match="customError" />
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Paid. Thank you." className="ps-4" />
        <GlassFormSubmit pendingLabel="Paying" successLabel="Paid" className="ms-auto">
          Pay $24
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
