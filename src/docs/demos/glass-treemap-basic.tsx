import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'

const spent = [
  {
    label: 'House',
    children: [
      { label: 'Rent', value: 1150 },
      { label: 'Power', value: 140 },
      { label: 'Repairs', value: 95 },
      { label: 'Water', value: 38 },
    ],
  },
  {
    label: 'Food',
    children: [
      { label: 'Market', value: 420 },
      { label: 'Eating out', value: 210 },
      { label: 'Coffee', value: 64 },
    ],
  },
  {
    label: 'Travel',
    children: [
      { label: 'Trains', value: 180 },
      { label: 'A weekend in Batumi', value: 260 },
      { label: 'Bicycle', value: 45 },
    ],
  },
  {
    label: 'Rest',
    children: [
      { label: 'Books', value: 52 },
      { label: 'Cinema', value: 36 },
      { label: 'Gifts', value: 88 },
    ],
  },
]

// Each group has a colour, and each tile is as large as it counts. Point at one, or touch it: a pane of clear
// glass goes to it and takes its size, and beside it stand its number and its shares. Tab reaches it, and the
// arrow keys go from the largest to the smallest.
export default function Demo() {
  return (
    <figure className="w-full max-w-2xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Where the money went in October</figcaption>
      <GlassTreemap aria-label="Spent in October" data={spent} valueLabel="Spent" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
    </figure>
  )
}
