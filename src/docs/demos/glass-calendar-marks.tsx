import { GlassCalendar, type GlassCalendarMark } from '@/components/liquid-glass/glass-calendar'

const marks: GlassCalendarMark[] = [
  { date: '2026-10-05', label: 'Rent' },
  { date: '2026-10-14', tone: 'blue', label: 'Dentist, 10:30' },
  { date: '2026-10-22', tone: 'green', label: 'Mei lands' },
  { date: '2026-10-22', tone: 'red', label: 'Tax return is due' },
]

// Any number of days (`mode="multiple"`): press one to choose it, and again to let it go. The dots are what
// is on a day (`marks`), and a screen reader hears their words after the date. The numbers before the weeks
// are their ISO numbers, and the days of the weekend cannot be chosen.
export default function Demo() {
  return <GlassCalendar mode="multiple" aria-label="Days at the office" defaultValue={['2026-10-13', '2026-10-15', '2026-10-20']} today="2026-10-12" marks={marks} weekNumbers weekStartsOn={1} unavailable={{ weekday: [0, 6] }} />
}
