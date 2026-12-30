'use client'

import { useState } from 'react'

import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'

const PRESETS: Record<string, number[]> = {
  Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Bass boost': [7, 6, 4, 2, 0, 0, 0, 0, 0, 0],
  Voice: [-5, -3, -1, 1, 3, 4, 4, 2, 0, -2],
  Night: [-6, -4, -2, 0, 1, 1, 0, -2, -4, -6],
}
const bands = ['32', '64', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'].map((label) => ({ label, detail: 'Hz' }))

// A preset is a list of numbers. Once a band is moved by hand it is nobody's preset any more.
export default function Demo() {
  const [gains, setGains] = useState(PRESETS['Bass boost']!)
  const preset = Object.keys(PRESETS).find((name) => PRESETS[name]!.join() === gains.join())
  return (
    <GlassCard className="flex w-full max-w-sm flex-col gap-4 p-5">
      <GlassNativeSelect aria-label="Preset" className="w-full" value={preset ?? 'Yours'} onChange={(event) => PRESETS[event.target.value] && setGains(PRESETS[event.target.value]!)}>
        {[...Object.keys(PRESETS), ...(preset ? [] : ['Yours'])].map((name) => (
          <option key={name}>{name}</option>
        ))}
      </GlassNativeSelect>
      <GlassEqualizer aria-label="Equalizer" className="w-full" bands={bands} value={gains} onValueChange={setGains} />
    </GlassCard>
  )
}
