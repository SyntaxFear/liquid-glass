import { useState } from 'react'

import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'

const euros = { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } as const
const spans = {
  week: { nights: 214, nightsBy: 0.06, income: 18420, incomeBy: 0.112, off: 9, offBy: 0.5, line: [22, 31, 28, 35, 30, 41, 27] },
  month: { nights: 962, nightsBy: 0.124, income: 80310, incomeBy: 0.087, off: 31, offBy: -0.08, line: [180, 205, 198, 240, 232, 268] },
  year: { nights: 9870, nightsBy: 0.21, income: 812600, incomeBy: 0.264, off: 402, offBy: -0.115, line: [410, 520, 760, 1080, 1240, 980, 1310, 1420] },
}

// Choose another span: every digit rolls to its new value, up for more and down for less. The arrow says
// which way a figure went and the colour whether that is good: fewer cancelled is green.
export default function Demo() {
  const [span, setSpan] = useState<keyof typeof spans>('month')
  const now = spans[span]
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-8">
      <GlassStatGroup aria-label={`This ${span}`}>
        <GlassStat label="Nights booked" value={now.nights} change={now.nightsBy} note={`from last ${span}`} chart={<GlassSparkline data={now.line} className="h-7 w-14" />} />
        <GlassStat label="Income" value={now.income} format={euros} change={now.incomeBy} note={`from last ${span}`} />
        <GlassStat label="Cancelled" value={now.off} change={now.offBy} goodWhen="down" note={`from last ${span}`} />
      </GlassStatGroup>
      <GlassTabs
        aria-label="Span"
        value={span}
        onValueChange={setSpan}
        options={[
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
          { value: 'year', label: 'Year' },
        ]}
      />
    </div>
  )
}
