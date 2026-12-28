import { useState } from 'react'

import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

// Press Save with the number as it is: the form waits, and the field says why. The line under it is what
// your code gets, however the number was written.
export default function Demo() {
  const [tax, setTax] = useState('1234567')
  return (
    <GlassForm className="min-h-[14rem] max-w-80" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="tax">
        <GlassFieldLabel>Tax number of the company</GlassFieldLabel>
        <GlassMaskedInput required mask="##-#######" value={tax} onValueChange={setTax} className="w-full" />
        <GlassFieldHint className="tabular-nums">{tax || 'Nothing yet'}</GlassFieldHint>
        <GlassFieldError match="valueMissing">Enter the tax number.</GlassFieldError>
        <GlassFieldError match="customError">A tax number has nine digits.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Saved." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
