import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'

// A receipt for a parcel. Send it unsigned: the field shakes and says what is missing. Sign, and send it again:
// what the form gets under `signature` is the picture you see then, black, cut to the ink and twice its size.
export default function Demo() {
  const [picture, setPicture] = useState<string | null>(null)
  return (
    <form
      className="flex min-h-[24rem] w-96 max-w-full flex-col gap-4 text-neutral-900 dark:text-white"
      onReset={() => setPicture(null)}
      onSubmit={(event) => {
        event.preventDefault()
        setPicture(String(new FormData(event.currentTarget).get('signature')))
      }}
    >
      <GlassField name="signature">
        <GlassFieldLabel>Received by</GlassFieldLabel>
        <GlassSignaturePad required className="w-full" />
        <GlassInputError match="valueMissing">Sign on the line first.</GlassInputError>
      </GlassField>
      <div className="mt-6 flex h-12 items-center justify-between gap-4">
        {picture ? <img src={picture} alt="The signature that was sent" className="h-12 min-w-0 object-contain dark:invert" /> : <span className="text-sm text-neutral-600 dark:text-neutral-400">Parcel 4134, one box</span>}
        <div className="flex gap-2">
          {picture && <GlassButton type="reset">Again</GlassButton>}
          <GlassButton type="submit" material="tinted" className="bg-[#007AFF] text-white dark:bg-[#0A84FF]">
            Send
          </GlassButton>
        </div>
      </div>
    </form>
  )
}
