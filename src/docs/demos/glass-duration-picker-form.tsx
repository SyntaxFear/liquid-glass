import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldHint, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const MINUTE = 60000

// From half an hour to three: what lies outside is fainter, and with three hours the minutes turn back to
// none. It begins with no time, and the form asks for one. The field sends milliseconds.
export default function Demo() {
  const [sent, setSent] = useState(0)
  return (
    <form
      className="w-full max-w-80"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(Number(new FormData(event.currentTarget).get('length')) / MINUTE)
      }}
    >
      <GlassPanel className="flex flex-col gap-4 p-5">
        <GlassField name="length">
          <GlassFieldLabel>Length of the workshop</GlassFieldLabel>
          <GlassDurationPicker min={30 * MINUTE} max={180 * MINUTE} step={15} required className="w-full" />
          <GlassFieldHint>Half an hour to three hours.</GlassFieldHint>
          <GlassFieldError match="valueMissing">Say how long it takes.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" className="w-full">
          {sent ? `Saved: ${sent} minutes` : 'Save'}
        </GlassButton>
      </GlassPanel>
    </form>
  )
}
