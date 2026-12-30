'use client'

import { useState } from 'react'

import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'

const days: Record<string, number> = { AT: 2, BE: 3, CH: 4, DE: 2, FR: 3, IT: 4, LU: 3, NL: 3 }

// Press Order with nothing chosen: the field says what is missing. Only the eight countries that the shop
// sends to can be found, and your code gets the one that is chosen as its two letters.
export default function Demo() {
  const [country, setCountry] = useState<string | null>(null)
  return (
    <GlassForm className="min-h-[24rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="country">
        <GlassFieldLabel>Send it to</GlassFieldLabel>
        <GlassCountryPicker required autoComplete="country" countries={Object.keys(days)} value={country} onValueChange={setCountry} className="w-full" />
        <GlassFieldHint>{country ? `Arrives in ${days[country]} days` : 'Eight countries in Europe'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Choose a country.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Your order is on its way." className="ps-4" />
        <GlassFormSubmit pendingLabel="Ordering" successLabel="Ordered" className="ms-auto">
          Order
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
