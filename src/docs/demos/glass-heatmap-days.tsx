import { useState } from 'react'

import { GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

/** Kilometres on foot, on the days there were any: more in summer, and at the weekend. */
const walks = Array.from({ length: 730 }, (_, i) => {
  const date = new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10)
  const season = 5 + 4 * Math.sin(((i - 100) / 365) * 2 * Math.PI)
  const luck = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1
  return { date, value: luck < 0.3 ? 0 : Math.round(season * luck * (i % 7 > 4 ? 2 : 1) * 10) / 10 }
}).filter(({ value }) => value > 0)

// A year of days, a column a week. Only the days with a walk are in the data, so `missing={0}` says what
// the others are. On a phone the grid scrolls sideways and starts at its newest end; a tap reads a day.
export default function Demo() {
  const [year, setYear] = useState<'2025' | '2026'>('2026')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Walks</h3>
        <GlassTabs
          aria-label="Year"
          size="sm"
          value={year}
          onValueChange={setYear}
          options={[
            { value: '2025', label: '2025' },
            { value: '2026', label: '2026' },
          ]}
        />
      </div>
      <GlassHeatmapDays aria-label={`Walks in ${year}`} tone="green" data={walks} from={`${year}-01-01`} to={`${year}-12-31`} missing={0} format={{ style: 'unit', unit: 'kilometer' }} />
    </div>
  )
}
