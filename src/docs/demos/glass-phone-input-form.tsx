import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'

// Leave out a digit and press Save: the form waits, and the field says why. The line under it is what
// your code gets, whatever way the number was written. Only the four countries of the tour can be chosen.
export default function Demo() {
  const [phone, setPhone] = useState('+99555512345')
  return (
    <GlassForm className="min-h-[20rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="guide">
        <GlassFieldLabel>Phone of the guide</GlassFieldLabel>
        <GlassPhoneInput required value={phone} onValueChange={setPhone} defaultCountry="GE" countries={['AM', 'AZ', 'GE', 'TR']} className="w-full" />
        <GlassFieldHint className="tabular-nums">{phone || 'No number yet'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter a phone number.</GlassFieldError>
        <GlassFieldError match="customError">That number is not complete.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="The guide will be called." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
