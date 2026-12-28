import { useState } from 'react'

import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'

const rows = [12, 14, 15, 16, 17].map((row) => ({
  label: `${row}`,
  gap: row === 14,
  seats: ['A', 'B', 'C', null, 'D', 'E', 'F'].map((seat) => seat && { id: `${row}${seat}`, detail: row === 14 ? 'Extra legroom' : undefined }),
}))

// One seat for one passenger: with `max={1}` another seat takes the place of the picked one. `size="lg"` is for a thumb.
export default function Demo() {
  const [seat, setSeat] = useState(['14C'])
  return (
    <GlassSeatPicker
      aria-label={`Your seat: ${seat[0] ?? 'none'}`}
      size="lg"
      stage="Front of the plane"
      rows={rows}
      taken={['12A', '12B', '14F', '15D', '15E', '16A', '17C', '17D']}
      max={1}
      value={seat}
      onValueChange={setSeat}
    />
  )
}
