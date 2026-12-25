import { useState } from 'react'

import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'

// The large keys, with the letters of a telephone. The plus only goes in front.
export default function Demo() {
  const [number, setNumber] = useState('+1415')
  return (
    <div className="grid w-full max-w-80 gap-5">
      <output className="h-9 text-center text-3xl leading-9 font-medium tabular-nums text-neutral-900 dark:text-white">{number}</output>
      <GlassNumberKeypad size="lg" type="phone" letters maxLength={13} value={number} onValueChange={setNumber} labels={{ pad: 'Telephone number' }} />
    </div>
  )
}
