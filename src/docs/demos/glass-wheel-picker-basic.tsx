import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'

const hours = Array.from({ length: 24 }, (_, i) => i)
const minutes = Array.from({ length: 12 }, (_, i) => i * 5)
const presets = [
  { name: 'Eggs', hour: 0, minute: 10 },
  { name: 'Bread', hour: 0, minute: 45 },
  { name: 'Roast', hour: 2, minute: 30 },
]

// Two wheels under one band. Flick one: it glides on and lands on an entry. The minutes go round, the
// hours end. The buttons set both, and the wheels turn there one after the other; they are clear glass
// on the page, and the band is a flat fill, not glass.
export default function Demo() {
  const [hour, setHour] = useState(0)
  const [minute, setMinute] = useState(45)
  return (
    <div className="flex h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <GlassWheelPicker aria-label="Cook for">
        <GlassWheel aria-label="Hours" unit={hour === 1 ? 'hour' : 'hours'} options={hours} value={hour} onValueChange={setHour} />
        <GlassWheel aria-label="Minutes" unit="min" loop options={minutes} value={minute} onValueChange={setMinute} />
      </GlassWheelPicker>
      <div className="flex flex-wrap justify-center gap-2">
        {presets.map(({ name, ...to }) => (
          <GlassButton
            key={name}
            size="sm"
            surface="liquid"
            onClick={() => {
              setHour(to.hour)
              setMinute(to.minute)
            }}
          >
            {name}
          </GlassButton>
        ))}
      </div>
    </div>
  )
}
