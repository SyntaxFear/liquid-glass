import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const cities = [
  { city: 'Tbilisi', highs: [7, 9, 14, 19, 24, 29, 32, 32, 27, 21, 13, 9] },
  { city: 'Lisbon', highs: [15, 16, 18, 20, 22, 26, 28, 28, 27, 23, 18, 15] },
  { city: 'Reykjavík', highs: [3, 3, 4, 7, 10, 13, 15, 14, 11, 7, 4, 3] },
  { city: 'Kyoto', highs: [9, 10, 14, 20, 25, 28, 32, 34, 29, 23, 17, 12] },
  { city: 'Nairobi', highs: [26, 27, 27, 25, 24, 23, 22, 23, 26, 26, 24, 25] },
  { city: 'Oaxaca', highs: [27, 29, 31, 33, 32, 29, 28, 28, 27, 27, 27, 26] },
]

// More columns than there is room for: scroll sideways. The table fades out where there is more, and
// the first column (`stickyColumn`) stays, with a hairline at its edge once the others are under it.
// The keyboard reaches the box too: Tab to it, then the arrow keys.
export default function Demo() {
  return (
    <GlassTable stickyColumn density="compact" className="max-w-xl">
      <GlassTableCaption>The usual high of the day, in °C</GlassTableCaption>
      <GlassTableHeader>
        <GlassTableRow>
          <GlassTableHead>City</GlassTableHead>
          {months.map((month) => (
            <GlassTableHead key={month} numeric>
              {month}
            </GlassTableHead>
          ))}
        </GlassTableRow>
      </GlassTableHeader>
      <GlassTableBody>
        {cities.map(({ city, highs }) => (
          <GlassTableRow key={city}>
            <GlassTableHead scope="row">{city}</GlassTableHead>
            {highs.map((high, i) => (
              <GlassTableCell key={months[i]} numeric>
                {high}
              </GlassTableCell>
            ))}
          </GlassTableRow>
        ))}
      </GlassTableBody>
    </GlassTable>
  )
}
