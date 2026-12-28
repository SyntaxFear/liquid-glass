import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'

const said: Record<string, Record<string, number>> = {
  Spring: { rain: 40, umbrellas: 26, magnolia: 24, boots: 12, seeds: 11, wind: 10, tulips: 9, mud: 8, asparagus: 7, light: 6, bicycles: 5, 'open windows': 4 },
  Summer: { beach: 44, ice: 30, heat: 26, wind: 14, bicycles: 13, 'open windows': 12, thunder: 9, peaches: 9, light: 8, sandals: 6, rain: 5, late: 4 },
  Autumn: { leaves: 42, rain: 30, soup: 22, wind: 20, boots: 14, pumpkins: 12, umbrellas: 11, chestnuts: 10, light: 7, fog: 7, late: 5, mud: 5 },
}
const seasons = Object.keys(said)

// Other words, the same cloud: what stays goes to its new place and size, and what is new fades in.
export default function Demo() {
  const [season, setSeason] = useState(seasons[0])
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <GlassTabs aria-label="Season" options={seasons.map((value) => ({ value, label: value }))} value={season} onValueChange={setSeason} />
      <GlassWordCloud aria-label={`Words of the ${season.toLowerCase()}`} height={220} data={Object.entries(said[season]).map(([label, value]) => ({ label, value }))} />
    </div>
  )
}
