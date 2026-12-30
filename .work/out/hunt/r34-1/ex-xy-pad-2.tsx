'use client'

import { useState } from 'react'

import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

// The light that falls on a word: the pad moves it, and the blue shadow goes the other way. `showValue={false}` leaves the
// names and figures out where the result says it all; a screen reader still hears them.
export default function Demo() {
  const [light, setLight] = useState({ x: -6, y: 8 })
  return (
    <GlassPanel className="flex w-full max-w-md flex-col items-center gap-5 p-5">
      <p className="py-4 text-5xl font-semibold tracking-tight" style={{ textShadow: `${-light.x}px ${light.y}px 8px rgb(50 145 255 / 0.7)` }}>
        Shadow
      </p>
      <GlassXYPad
        aria-label="Light"
        className="h-40 w-full"
        showValue={false}
        value={light}
        onValueChange={setLight}
        x={{ label: 'Across', min: -20, max: 20 }}
        y={{ label: 'Up', min: -20, max: 20 }}
      />
    </GlassPanel>
  )
}
