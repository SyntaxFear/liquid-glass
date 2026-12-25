import { useState } from 'react'

import { GlassRadarChart, type GlassRadarChartProps } from '@/components/liquid-glass/glass-radar-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Month = { month: string; tbilisi: number; batumi: number | null }

const series: GlassRadarChartProps<Month>['series'] = [
  { key: 'tbilisi', label: 'Tbilisi' },
  { key: 'batumi', label: 'Batumi' },
]
const year = (tbilisi: number[], batumi: (number | null)[]): Month[] =>
  tbilisi.map((share, i) => ({ month: new Date(Date.UTC(2026, i, 1)).toLocaleDateString('en', { month: 'short', timeZone: 'UTC' }), tbilisi: share, batumi: batumi[i] }))

const YEARS = {
  2025: year([0.52, 0.5, 0.58, 0.66, 0.74, 0.7, 0.62, 0.6, 0.76, 0.8, 0.6, 0.64], [null, null, 0.2, 0.31, 0.48, 0.74, 0.92, 0.95, 0.66, 0.35, 0.18, null]),
  2026: year([0.6, 0.57, 0.63, 0.72, 0.8, 0.78, 0.7, 0.68, 0.83, 0.86, 0.69, 0.75], [0.22, 0.24, 0.3, 0.42, 0.6, 0.85, 0.97, 0.98, 0.77, 0.47, 0.28, 0.31]),
}

// Twelve months make a round year. Change it: the shapes go over into the other year. In 2025 the house in
// Batumi was shut over the winter, so its shape stays open there and has no fill. The lens keeps to whichever
// of the two is further out.
export default function Demo() {
  const [shown, setShown] = useState<'2025' | '2026'>('2025')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Beds taken</h3>
        <GlassTabs
          aria-label="Year"
          size="sm"
          value={shown}
          onValueChange={setShown}
          options={[
            { value: '2025', label: '2025' },
            { value: '2026', label: '2026' },
          ]}
        />
      </div>
      <GlassRadarChart aria-label={`Beds taken in ${shown}, by house`} data={YEARS[shown]} x="month" xLabel="Month" series={series} max={1} format={{ style: 'percent' }} height={320} />
    </div>
  )
}
