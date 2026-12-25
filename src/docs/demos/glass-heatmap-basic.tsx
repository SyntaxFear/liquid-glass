import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hours = Array.from({ length: 14 }, (_, i) => `${i + 9}:00`)

/** Guests in a museum: a little rush at noon, a larger one in the afternoon, more at the weekend. It is shut on Monday, and closes early on Sunday. */
const guests = days.map((_, day) =>
  hours.map((_, i) => {
    if (day === 0 || (day === 6 && i > 9)) return null
    const rush = 60 * Math.exp(-((i - 3) ** 2) / 4) + 95 * Math.exp(-((i - 7) ** 2) / 8)
    return Math.max(0, Math.round(rush * (day > 4 ? 1.6 : 1) + 9 * Math.sin(day * 2.3 + i * 1.7) - 3))
  }),
)

// Move over the grid: the lens glides from cell to cell and the number rolls on the pane beside it. With
// Tab it is reached by the keyboard too, and the arrow keys go all four ways. On Monday the museum is
// shut: an empty frame, which is not the same as nobody.
export default function Demo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <h3 className="text-[17px] leading-6 font-semibold">Guests by the hour</h3>
      <GlassHeatmap aria-label="Guests by the hour" rows={days} columns={hours} data={guests} emptyLabel="Closed" />
    </div>
  )
}
