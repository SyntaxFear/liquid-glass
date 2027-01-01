import { useState } from 'react'
import { GlassCardInput, type GlassCardValue } from '@/components/liquid-glass/glass-card-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
export function Pay() { const [card, setCard] = useState<GlassCardValue>({}); return <GlassForm className="m-8 max-w-80" onSubmit={async () => { await new Promise((r) => setTimeout(r, 500)); return { card: 'The bank said no.' } }}><GlassField name="card"><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput required className="w-full" value={card} onValueChange={setCard} /><GlassFieldError match="valueMissing">Enter your card.</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassFormSubmit>Pay</GlassFormSubmit></GlassForm> }
