import { GlassLineChart } from '@/components/liquid-glass/glass-chart'

const months = [
  { month: '2026-01-01', nights: 212 },
  { month: '2026-02-01', nights: 268 },
  { month: '2026-03-01', nights: 241 },
  { month: '2026-04-01', nights: 356 },
  { month: '2026-05-01', nights: 402 },
  { month: '2026-06-01', nights: 538 },
  { month: '2026-07-01', nights: 694 },
  { month: '2026-08-01', nights: 721 },
  { month: '2026-09-01', nights: 563 },
  { month: '2026-10-01', nights: 418 },
  { month: '2026-11-01', nights: 297 },
  { month: '2026-12-01', nights: 455 },
]

// The line is drawn from January on, once. Then move the pointer over it, or press and slide a finger:
// a clear lens rides along the line to the nearest month, bending what is under its rim, and the pane
// beside it rolls to that month's number. With the keyboard, Tab reaches it and the arrow keys move it.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Nights booked in 2026</figcaption>
      <GlassLineChart aria-label="Nights booked in 2026" data={months} x="month" xLabel="Month" series={[{ key: 'nights', label: 'Nights' }]} />
    </figure>
  )
}
