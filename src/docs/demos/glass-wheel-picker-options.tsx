import { useState } from 'react'

import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const flavours = [
  { value: 'vanilla', label: 'Vanilla' },
  { value: 'chocolate', label: 'Chocolate' },
  { value: 'strawberry', label: 'Strawberry', disabled: true },
  { value: 'pistachio', label: 'Pistachio' },
  { value: 'lemon', label: 'Lemon' },
  { value: 'hazelnut', label: 'Hazelnut', disabled: true },
  { value: 'mango', label: 'Mango' },
  { value: 'coconut', label: 'Coconut' },
]

// One wheel of words that goes round. Strawberry and Hazelnut have run out: they are fainter, and the
// wheel comes to rest beside them. With the wheel focused, "m" goes to Mango.
export default function Demo() {
  const [flavour, setFlavour] = useState('pistachio')
  return (
    <div className="flex flex-col items-center gap-4">
      <GlassWheelPicker aria-label="Flavour" loop options={flavours} value={flavour} onValueChange={setFlavour} className="w-56" />
      <p aria-live="polite" className="text-sm text-neutral-600 dark:text-neutral-400">
        One scoop of {flavours.find((one) => one.value === flavour)?.label.toLowerCase()}
      </p>
    </div>
  )
}
