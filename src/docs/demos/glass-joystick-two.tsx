import { useState } from 'react'

import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const percent = (n: number) => `${Math.round(n * 100)}%`

// Two sticks for two thumbs, as on a drone's remote control. The left one goes up and down alone (`axis="y"`), the
// right one any way. `onValueChange` tells where each is, and says 0 the moment it is let go.
export default function Demo() {
  const [height, setHeight] = useState(0)
  const [move, setMove] = useState({ x: 0, y: 0 })
  return (
    <GlassPanel className="flex w-full max-w-md flex-col gap-5 p-4 sm:p-6">
      <div className="flex flex-wrap items-start justify-around gap-x-3 gap-y-6">
        <GlassJoystick label="Height" axis="y" onValueChange={({ y }) => setHeight(y)} />
        <GlassJoystick label="Move" onValueChange={setMove} />
      </div>
      <dl className="grid grid-cols-3 text-center text-[13px] leading-5 tabular-nums">
        {[
          ['Climb', height],
          ['Forward', move.y],
          ['Sideways', move.x],
        ].map(([name, value]) => (
          <div key={name} className="flex flex-col">
            <dt className="opacity-70">{name}</dt>
            <dd className="font-medium">{percent(+value)}</dd>
          </div>
        ))}
      </dl>
    </GlassPanel>
  )
}
