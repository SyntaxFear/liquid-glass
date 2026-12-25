import { GlassScatterPlot } from '@/components/liquid-glass/glass-scatter-plot'

const NAMES = ['Mill', 'Orchard', 'Harbour', 'Attic', 'Garden', 'Tower', 'Barn', 'Bridge', 'Willow', 'Corner', 'Chapel', 'Meadow', 'Terrace', 'Boathouse', 'Lantern', 'Stone', 'Cedar', 'Station', 'Vineyard', 'Loft', 'Pear', 'Summit', 'Pier', 'Quiet']
const houses = NAMES.map((name, i) => {
  const km = Math.round((0.3 + 9 * ((i * 0.618) % 1)) * 10) / 10
  const place = i % 3 === 0 ? 'By the water' : i % 3 === 1 ? 'In town' : 'In the hills'
  return { name: `${name} House`, km, place, price: Math.round(190 - 13 * km + (i % 3 === 0 ? 48 : i % 3 === 1 ? 6 : -14) + 22 * Math.sin(i * 2.1)) }
})

// Each place has a colour and a shape. Point near a house, or touch it: a round lens goes to the nearest one,
// and beside it stand its name and its numbers. Tab reaches it, and the arrow keys go from the nearest
// to the centre to the farthest.
export default function Demo() {
  return (
    <figure className="w-full max-w-2xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">Is it dearer near the centre?</figcaption>
      <GlassScatterPlot
        aria-label="Houses by their distance to the centre and their price"
        data={houses}
        x="km"
        xLabel="Distance to the centre"
        xFormat={{ style: 'unit', unit: 'kilometer' }}
        y="price"
        yLabel="A night"
        format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
        label="name"
        group="place"
        groupLabel="Where"
      />
    </figure>
  )
}
