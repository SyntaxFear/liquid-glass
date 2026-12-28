import { useState } from 'react'

import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const PLACES = {
  Bergen: { temperature: 6, condition: 'rain', high: 8, low: 4 },
  Nairobi: { temperature: 24, condition: 'partly-cloudy', high: 27, low: 15 },
  Sapporo: { temperature: -3, condition: 'snow', high: -1, low: -8 },
} as const

// Over a picture it lies on a pane of glass, and with only the weather of now it is a small one. Choose another
// place: the number rolls to the one of there.
export default function Demo() {
  const [place, setPlace] = useState<keyof typeof PLACES>('Bergen')
  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-[28px] bg-[#7dd3fc] p-4">
        <div aria-hidden className="absolute top-6 right-20 size-28 rounded-full bg-[#fde68a]" />
        <div aria-hidden className="absolute -bottom-48 -left-10 size-96 rounded-full bg-[#0f766e]" />
        <div aria-hidden className="absolute -right-16 -bottom-60 size-[28rem] rounded-full bg-[#134e4a]" />
        <GlassWeatherCard variant="glass" place={place} {...PLACES[place]} className="relative w-64" />
      </div>
      <GlassTabs aria-label="Place" size="sm" value={place} onValueChange={setPlace} options={(Object.keys(PLACES) as (keyof typeof PLACES)[]).map((value) => ({ value, label: value }))} />
    </div>
  )
}
