import { useState } from 'react'

import { GlassLineChart, type GlassChartSeries } from '@/components/liquid-glass/glass-chart'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type Stay = { day: string; tbilisi: number; batumi: number | null; mestia: number }

const series: GlassChartSeries<Stay>[] = [
  { key: 'tbilisi', label: 'Tbilisi' },
  { key: 'batumi', label: 'Batumi' },
  { key: 'mestia', label: 'Mestia' },
]

/** How full three houses were, in per cent. Batumi was shut for a week in October: nothing, not zero. */
const year: Stay[] = Array.from({ length: 365 }, (_, i) => {
  const season = Math.sin(((i - 100) / 365) * 2 * Math.PI)
  const week = Math.sin((i / 7) * 2 * Math.PI)
  const full = (middle: number, swing: number, weekend: number) => Math.round(Math.min(100, middle + swing * season + weekend * week + 3 * Math.sin(i * 1.7)))
  return {
    day: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
    tbilisi: full(66, 12, 8),
    batumi: i >= 343 && i < 350 ? null : full(48, 38, 6),
    mestia: full(38, -20, 5),
  }
})

/** Every day of the last month or three, and a day a week of the whole year. */
const RANGES = { month: year.slice(-31), quarter: year.slice(-92), year: year.filter((_, i) => i % 7 === 0) }

// Change the range: the lines go from the shape they had to the new one, and the names under them from
// days to months. Each line has a dash of its own, so nobody needs the colours. Over three of them the
// lens is a tall one, and the pane has every value; in the gap Batumi has none. The line at 80 % is
// drawn by the demo, with `children`.
export default function Demo() {
  const [range, setRange] = useState<keyof typeof RANGES>('month')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Beds taken</h3>
        <GlassTabs
          aria-label="Range"
          size="sm"
          value={range}
          onValueChange={setRange}
          options={[
            { value: 'month', label: 'Month' },
            { value: 'quarter', label: 'Quarter' },
            { value: 'year', label: 'Year' },
          ]}
        />
      </div>
      <GlassLineChart
        aria-label="Beds taken, by house"
        data={RANGES[range]}
        x="day"
        xLabel="Day"
        series={series}
        min={0}
        max={100}
        format={(value) => `${value}%`}
        height={260}
      >
        {({ left, right, y }) => (
          <>
            <line x1={left} x2={right} y1={y(80)} y2={y(80)} stroke="currentColor" strokeOpacity={0.55} />
            <text x={right} y={y(80) - 6} textAnchor="end" fill="currentColor" fillOpacity={0.7}>
              Target
            </text>
          </>
        )}
      </GlassLineChart>
    </div>
  )
}
