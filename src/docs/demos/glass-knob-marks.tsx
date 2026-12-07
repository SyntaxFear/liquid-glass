import { useState } from 'react'

import { GlassKnob } from '@/components/liquid-glass/glass-knob'

const speeds = ['Off', 'Low', 'Mid', 'High']

// Turn these round, as in life (`gesture="around"`). The oven clicks into the three heats it is used at,
// with a small nudge, and stops at any other in between; the fan has four places and no more, and
// `format` writes their names.
export default function Demo() {
  const [heat, setHeat] = useState(180)
  const [fan, setFan] = useState(1)
  return (
    <div className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8">
      <GlassKnob size="lg" label="Oven" gesture="around" min={50} max={250} step={5} marks={[100, 180, 220]} format={(value) => `${value}°`} color="#ff8d28" value={heat} onValueChange={setHeat} />
      <GlassKnob size="lg" label="Fan" gesture="around" min={0} max={3} marks={[0, 1, 2, 3]} format={(value) => speeds[value]} value={fan} onValueChange={setFan} />
    </div>
  )
}
