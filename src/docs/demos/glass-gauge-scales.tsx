import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'

// Three scales of their own. Outside goes from 20 below zero to 40 above. The oven has a target, the dot on
// its ring: press Heat and watch the fill come up to it. The tank is written with its unit, in the
// language of the page.
export default function Demo() {
  const [oven, setOven] = useState(120)
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-6">
        <GlassGauge label="Outside" min={-20} max={40} value={-6} format={{ style: 'unit', unit: 'celsius' }} color="#34c759" showRange />
        <GlassGauge label="Oven" min={50} max={250} value={oven} target={200} format={(value) => `${value}°`} color="#ff8d28" showRange />
        <GlassGauge label="Tank" max={60} value={38} format={{ style: 'unit', unit: 'liter' }} showRange />
      </div>
      <GlassButton onClick={() => setOven(oven >= 200 ? 50 : oven + 40)}>{oven >= 200 ? 'Let it cool' : 'Heat'}</GlassButton>
    </div>
  )
}
