import { useState } from 'react'

import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'

// A widget with its settings on the back. Those are pressed themselves, so the card is turned by its button
// alone (`pressable={false}`), and Done turns it back: which side is up is this example's to keep.
export default function Demo() {
  const [flipped, setFlipped] = useState(false)
  const [fahrenheit, setFahrenheit] = useState(false)
  const [wind, setWind] = useState(true)
  return (
    <div className="relative isolate flex w-full max-w-xl items-center justify-center py-8">
      <span aria-hidden className="absolute top-2 right-[14%] -z-10 size-44 rounded-full bg-[#30d158]" />
      <span aria-hidden className="absolute bottom-0 left-[12%] -z-10 size-52 rounded-full bg-[#5e5ce6]" />
      <GlassFlipCard
        aria-label="Weather in Tbilisi"
        className="size-60 p-5"
        flipped={flipped}
        onFlippedChange={setFlipped}
        pressable={false}
        toggleLabel="Settings"
        front={
          <div className="flex h-full flex-col justify-between">
            <p className="pe-8 text-[17px] leading-6 font-semibold">Tbilisi</p>
            <div>
              <p className="text-[56px] leading-none font-light tracking-[-0.04em]">{fahrenheit ? '75°' : '24°'}</p>
              <p className="mt-2 text-sm font-medium">Clear until the evening</p>
              {wind && <p className="text-sm opacity-70">Wind from the north, 12 km/h</p>}
            </div>
          </div>
        }
        back={
          <div className="flex h-full flex-col justify-between">
            <p className="pe-8 text-[17px] leading-6 font-semibold">Settings</p>
            <div className="flex flex-col gap-3">
              <Switch label="Fahrenheit" checked={fahrenheit} onChange={setFahrenheit} />
              <Switch label="Wind" checked={wind} onChange={setWind} />
            </div>
            <GlassSoftButton size="lg" onClick={() => setFlipped(false)}>
              Done
            </GlassSoftButton>
          </div>
        }
      />
    </div>
  )
}
