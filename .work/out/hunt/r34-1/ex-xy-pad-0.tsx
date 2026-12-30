'use client'

import { useState } from 'react'

import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

// Press anywhere and the drop comes there. Held, it turns to clear glass, which bends the lines under it.
// With the keyboard, ← and → change the first value, ↑ and ↓ the second, and with Shift they go a tenth of the
// way at once. A double press puts back where it began.
export default function Demo() {
  const [filter, setFilter] = useState({ x: 62, y: 30 })
  return <GlassXYPad aria-label="Filter" value={filter} defaultValue={{ x: 62, y: 30 }} onValueChange={setFilter} x={{ label: 'Cutoff' }} y={{ label: 'Resonance' }} className="w-80" />
}
