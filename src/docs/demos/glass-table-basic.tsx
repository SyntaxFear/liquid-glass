import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableFooter, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const bookings = [
  { guest: 'Ana Beridze', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Mateo Silva', trip: 'Tbilisi to Batumi', nights: 7, total: 1480, tone: 'green', status: 'Paid' },
  { guest: 'Yuki Tanaka', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'orange', status: 'Due' },
  { guest: 'Kwame Mensah', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'green', status: 'Paid' },
  { guest: 'Ingrid Dahl', trip: 'Ski in Gudauri', nights: 6, total: 1965, tone: 'red', status: 'Late' },
  { guest: 'Farah Aziz', trip: 'Tbilisi weekend', nights: 2, total: 310, tone: 'green', status: 'Paid' },
  { guest: 'Leilani Kahale', trip: 'Black Sea coast', nights: 4, total: 725, tone: 'orange', status: 'Due' },
  { guest: 'Tomasz Nowak', trip: 'Kazbek on foot', nights: 3, total: 640, tone: 'green', status: 'Paid' },
  { guest: 'Chidi Okafor', trip: 'Wine in Kakheti', nights: 2, total: 390, tone: 'green', status: 'Paid' },
  { guest: 'Lucía Ortega', trip: 'Svaneti towers', nights: 5, total: 1120, tone: 'orange', status: 'Due' },
] as const

// Scroll the rows: they go by under the header, which is frosted glass from the moment something is
// under it. Figures stand at the end of their column, digit under digit. The box has a height
// (`max-h-88`); without one the table is as long as its rows.
export default function Demo() {
  return (
    <GlassTable stickyHeader className="max-h-88 max-w-2xl" aria-label="Bookings">
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>Guest</GlassTableHead>
          <GlassTableHead>Trip</GlassTableHead>
          <GlassTableHead>Status</GlassTableHead>
          <GlassTableHead numeric>Nights</GlassTableHead>
          <GlassTableHead numeric>Total</GlassTableHead>
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {bookings.map(({ guest, trip, nights, total, tone, status }) => (
          <GlassTableRow key={guest}>
            <GlassTableCell className="font-medium">{guest}</GlassTableCell>
            <GlassTableCell>{trip}</GlassTableCell>
            <GlassTableCell>
              <GlassChip size="sm" tone={tone} dot>
                {status}
              </GlassChip>
            </GlassTableCell>
            <GlassTableCell numeric>{nights}</GlassTableCell>
            <GlassTableCell numeric>${total.toLocaleString('en')}</GlassTableCell>
          </GlassTableRow>
        ))}
      </GlassTableBody>
      <GlassTableFooter>
        <GlassTableRow>
          <GlassTableCell colSpan={3}>10 bookings</GlassTableCell>
          <GlassTableCell numeric>{bookings.reduce((sum, { nights }) => sum + nights, 0)}</GlassTableCell>
          <GlassTableCell numeric>${bookings.reduce((sum, { total }) => sum + total, 0).toLocaleString('en')}</GlassTableCell>
        </GlassTableRow>
      </GlassTableFooter>
    </GlassTable>
  )
}
