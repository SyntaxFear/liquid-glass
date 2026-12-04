import { GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const channels = [
  { label: 'Direct', value: 412 },
  { label: 'Partners', value: 286 },
  { label: 'Search', value: 174 },
  { label: 'Friends', value: 98 },
  { label: 'Other', value: 41, tone: 'neutral' as const },
]

const guides = [
  { guide: 'Nino Beridze', trips: 31, weeks: [2, 3, 2, 4, 3, 5, 4, 8] },
  { guide: 'Kwame Mensah', trips: 26, weeks: [4, 5, 3, 3, 4, 2, 3, 2] },
  { guide: 'Lucía Ortega', trips: 19, weeks: [1, 1, null, null, 3, 4, 5, 5] },
]

// The ring opens once, clockwise. Point at a part, or at its line in the list: the lens goes along the
// ring to it and the middle rolls from the sum to that part. In the table every row has a sparkline,
// a drawing with no script; a week that is missing is a gap in it.
export default function Demo() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <GlassDonutChart aria-label="Where guests come from" data={channels} totalLabel="Guests" />
      <GlassTable density="compact" aria-label="Trips by guide">
        <GlassTableHeader>
          <GlassTableRow>
            <GlassTableHead>Guide</GlassTableHead>
            <GlassTableHead>Last 8 weeks</GlassTableHead>
            <GlassTableHead numeric>Trips</GlassTableHead>
          </GlassTableRow>
        </GlassTableHeader>
        <GlassTableBody>
          {guides.map(({ guide, trips, weeks }) => (
            <GlassTableRow key={guide}>
              <GlassTableCell className="font-medium">{guide}</GlassTableCell>
              <GlassTableCell>
                <GlassSparkline data={weeks} min={0} max={8} className="block h-7 w-20" aria-label={`Trips a week, lately ${weeks.at(-1)}`} />
              </GlassTableCell>
              <GlassTableCell numeric>{trips}</GlassTableCell>
            </GlassTableRow>
          ))}
        </GlassTableBody>
      </GlassTable>
    </div>
  )
}
