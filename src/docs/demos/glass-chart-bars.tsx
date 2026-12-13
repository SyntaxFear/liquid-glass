import { useState } from 'react'

import { GlassBarChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Trip = { trip: string; guide: number; stay: number; food: number }

const trips: Trip[] = [
  { trip: 'Kazbek on foot', guide: 5400, stay: 7200, food: 3100 },
  { trip: 'Svaneti towers', guide: 4300, stay: 9800, food: 3900 },
  { trip: 'Wine in Kakheti', guide: 2600, stay: 4100, food: 6700 },
  { trip: 'Batumi coast', guide: 1500, stay: 8600, food: 4400 },
  { trip: 'Tbilisi weekend', guide: 1900, stay: 5200, food: 3600 },
]

const series: GlassChartSeries<Trip>[] = [
  { key: 'stay', label: 'Stay' },
  { key: 'food', label: 'Food' },
  { key: 'guide', label: 'Guide' },
]

// Side by side to compare the parts, on top of each other to compare the wholes, and lying down where
// the names are long: the bars go from one to the other on a spring. On a bar chart the lens is a pane
// around the whole group. Tab to it and use the arrow keys, or tap a group on a phone.
export default function Demo() {
  const [way, setWay] = useState<'beside' | 'stacked' | 'lying'>('beside')
  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">What a trip brought in</h3>
        <GlassTabs
          aria-label="Bars"
          size="sm"
          value={way}
          onValueChange={setWay}
          options={[
            { value: 'beside', label: 'Beside' },
            { value: 'stacked', label: 'Stacked' },
            { value: 'lying', label: 'Lying' },
          ]}
        />
      </div>
      <GlassBarChart
        aria-label="What a trip brought in"
        data={trips}
        x="trip"
        xLabel="Trip"
        series={series}
        stacked={way !== 'beside'}
        totalLabel={way !== 'beside' ? 'Total' : undefined}
        horizontal={way === 'lying'}
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        height={260}
      />
    </div>
  )
}
