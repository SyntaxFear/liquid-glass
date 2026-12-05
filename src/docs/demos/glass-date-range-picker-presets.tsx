import { addDays, addMonths, startOfMonth } from '@ui-sdk/react/date'

import { GlassDateRangePicker, type GlassDateRangePreset } from '@/components/liquid-glass/glass-date-range-picker'

const presets: GlassDateRangePreset[] = [
  { label: 'Last 7 days', value: (today) => [addDays(today, -6), today] },
  { label: 'Last 30 days', value: (today) => [addDays(today, -29), today] },
  { label: 'This month', value: (today) => [startOfMonth(today), today] },
  { label: 'Last month', value: (today) => [addMonths(startOfMonth(today), -1), addDays(startOfMonth(today), -1)] },
]

// For a report: the ranges people ask for stand over the months, and nothing after today can be chosen.
// `today` is given here; left out, it is the visitor's own.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-full max-w-[38rem] items-start justify-center">
      <GlassDateRangePicker aria-label="Period of the report" defaultValue={['2026-10-06', '2026-10-12']} today="2026-10-12" max="2026-10-12" presets={presets} />
    </div>
  )
}
