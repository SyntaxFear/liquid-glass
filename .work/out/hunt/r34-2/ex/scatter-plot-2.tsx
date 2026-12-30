'use client'

import { useState } from 'react'

import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'

type City = { city: string; nights: number; stars: number; houses: number }

const YEARS: Record<'2025' | '2026', City[]> = {
  2025: [
    { city: 'Tbilisi', nights: 3.1, stars: 4.6, houses: 420 },
    { city: 'Batumi', nights: 4.8, stars: 4.1, houses: 260 },
    { city: 'Mestia', nights: 2.2, stars: 4.8, houses: 34 },
    { city: 'Kutaisi', nights: 1.6, stars: 4.2, houses: 88 },
    { city: 'Sighnaghi', nights: 1.9, stars: 4.7, houses: 41 },
    { city: 'Borjomi', nights: 3.4, stars: 4.3, houses: 57 },
  ],
  2026: [
    { city: 'Tbilisi', nights: 3.6, stars: 4.7, houses: 510 },
    { city: 'Batumi', nights: 5.4, stars: 4.4, houses: 340 },
    { city: 'Mestia', nights: 3.1, stars: 4.8, houses: 62 },
    { city: 'Kutaisi', nights: 2.4, stars: 4.3, houses: 120 },
    { city: 'Sighnaghi', nights: 2.2, stars: 4.8, houses: 55 },
    { city: 'Borjomi', nights: 3.3, stars: 4.1, houses: 60 },
    { city: 'Telavi', nights: 2.7, stars: 4.5, houses: 48 },
  ],
}
/** The marks of all the cities together, each as much as it has houses. */
const mean = (cities: City[]) => cities.reduce((sum, { stars, houses }) => sum + stars * houses, 0) / cities.reduce((sum, { houses }) => sum + houses, 0)

// A third number is the area of a bubble. Change the year: every city goes to its new place, because it has the
// same name, and one that is new grows there. The line across is drawn by the demo, with `children`.
export default function Demo() {
  const [year, setYear] = useState<'2025' | '2026'>('2025')
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[17px] leading-6 font-semibold">Stays by city</h3>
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
      <GlassScatterPlot aria-label="Cities by nights, marks and number of houses" data={YEARS[year]} x="nights" xLabel="Nights a stay" xMin={0} xMax={6} y="stars" yLabel="Marks out of five" min={3.8} max={5} size="houses" sizeLabel="Houses" label="city">
        {({ left, right, y }) => <path d={`M${left} ${y(mean(YEARS[year]))}H${right}`} stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="4 4" />}
      </GlassScatterPlot>
    </div>
  )
}
