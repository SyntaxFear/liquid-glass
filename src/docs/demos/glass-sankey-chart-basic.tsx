import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'

const flows = [
  { from: 'Salary', to: 'Budget', value: 3200 },
  { from: 'Garden flat', to: 'Budget', value: 900 },
  { from: 'Budget', to: 'Home', value: 1750 },
  { from: 'Budget', to: 'Food', value: 780 },
  { from: 'Budget', to: 'Travel', value: 420 },
  { from: 'Budget', to: 'Savings', value: 1150 },
  { from: 'Home', to: 'Rent', value: 1300 },
  { from: 'Home', to: 'Power', value: 450 },
]

// It is drawn from the left on, once. Point at a name's bar or at a band, or tap it: a pane of clear glass lies
// over it, the bands that belong to it grow stronger, and beside it stands how much it is. Tab reaches it, and
// the arrow keys go from a bar to what flows out of it.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Where a month goes</figcaption>
      <GlassSankeyChart aria-label="Where a month goes" data={flows} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
    </figure>
  )
}
