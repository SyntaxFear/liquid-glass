import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const start = { gain: 62, bass: 45, mid: 50, treble: 55, echo: 20 }
const knobs = [
  { key: 'gain', label: 'Gain' },
  { key: 'bass', label: 'Bass' },
  { key: 'mid', label: 'Mid' },
  { key: 'treble', label: 'Treble' },
  { key: 'echo', label: 'Echo' },
] as const

// Many values side by side, where sliders would fill the screen. Press one and turn the wheel, or use the
// arrow keys and Tab. `onValueCommit` runs once a knob is let go: here it writes the last change down.
export default function Demo() {
  const [last, setLast] = useState('Nothing changed yet')
  return (
    <GlassPanel className="flex w-full max-w-lg flex-col gap-5 p-6">
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-5">
        {knobs.map(({ key, label }) => (
          <GlassKnob key={key} size="sm" label={label} defaultValue={start[key]} onValueCommit={(value) => setLast(`${label} at ${value}`)} />
        ))}
      </div>
      <p aria-live="polite" className="text-center text-[13px] leading-5 opacity-70">
        {last}
      </p>
    </GlassPanel>
  )
}
