import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'

const steps = [
  { label: 'Opened the page', value: 12400 },
  { label: 'Picked dates', value: 5180 },
  { label: 'Chose a room', value: 2960 },
  { label: 'Paid', value: 1240 },
]

// The bars open from their middle, once. Point at a row, or tap it: a pane of clear glass lies over it, and
// under it stands how many were left, of the first step and of the one before. Tab reaches it, and the arrow
// keys go from step to step.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">From a visit to a booking</figcaption>
      <GlassFunnelChart aria-label="From a visit to a booking" data={steps} xLabel="Step" valueLabel="Guests" />
    </figure>
  )
}
