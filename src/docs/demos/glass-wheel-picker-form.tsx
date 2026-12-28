import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const sizes = ['Extra small', 'Small', 'Medium', 'Large', 'Extra large']

// It begins with nothing chosen (`defaultValue={null}`): the entry in the band is quiet, and the form
// asks for one. Turn the wheel, or tap what stands in the band. The panel is glass; the wheel lies on
// it and brings none of its own.
export default function Demo() {
  const [sent, setSent] = useState('')
  return (
    <form
      className="w-full max-w-72"
      onSubmit={(event) => {
        event.preventDefault()
        setSent(String(new FormData(event.currentTarget).get('size')))
      }}
      onReset={() => setSent('')}
    >
      <GlassPanel className="flex flex-col gap-4 p-5">
        <GlassField name="size">
          <GlassFieldLabel>Shirt size</GlassFieldLabel>
          <GlassWheelPicker options={sizes} defaultValue={null} required className="w-full" />
          <GlassFieldError match="valueMissing">Choose a size.</GlassFieldError>
        </GlassField>
        <GlassButton type="submit" className="w-full">
          {sent ? `Saved: ${sent}` : 'Save'}
        </GlassButton>
      </GlassPanel>
    </form>
  )
}
