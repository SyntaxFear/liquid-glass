import { useState } from 'react'

import { GlassSankeyChart, type GlassSankeyNode } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

const nodes: GlassSankeyNode[] = [
  { id: 'search', label: 'Search' },
  { id: 'friends', label: 'Friends', tone: 'orange' },
  { id: 'partners', label: 'Partners', tone: 'teal' },
  { id: 'asked', label: 'Asked for dates' },
  { id: 'booked', label: 'Booked' },
  { id: 'left', label: 'Left', tone: 'neutral' },
]

const flows = (season: 'spring' | 'summer') => {
  const [a, b, c, d, e, f, g, h] = season === 'spring' ? [420, 610, 260, 90, 180, 70, 540, 320] : [960, 540, 310, 60, 140, 160, 1170, 240]
  return [
    { from: 'search', to: 'asked', value: a },
    { from: 'search', to: 'left', value: b },
    { from: 'friends', to: 'asked', value: c },
    { from: 'friends', to: 'left', value: d },
    { from: 'partners', to: 'asked', value: e },
    { from: 'partners', to: 'left', value: f },
    { from: 'asked', to: 'booked', value: g, tone: 'green' as const },
    { from: 'asked', to: 'left', value: h, tone: 'neutral' as const },
  ]
}

// A band has the colour of what it comes from (or, where that has none, of what it goes to), unless it has one of its own. Change the season: every bar and
// every band goes over into its new size, and none passes another on its way.
export default function Demo() {
  const [season, setSeason] = useState<'spring' | 'summer'>('spring')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">How guests find us</h3>
        <GlassTabs
          aria-label="Season"
          size="sm"
          value={season}
          onValueChange={setSeason}
          options={[
            { value: 'spring', label: 'Spring' },
            { value: 'summer', label: 'Summer' },
          ]}
        />
      </div>
      <GlassSankeyChart aria-label="How guests find us" valueLabel="Guests" nodes={nodes} data={flows(season)} />
    </div>
  )
}
