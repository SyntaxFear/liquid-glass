import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'

const marks = [
  { of: 'Quiet', house: 8.4 },
  { of: 'Kitchen', house: 7.1 },
  { of: 'Beds', house: 9.2 },
  { of: 'Garden', house: 6.3 },
  { of: 'Way there', house: 5.2 },
  { of: 'Hosts', house: 9.6 },
]

// The shape opens from its middle, once. Move the pointer around it, or slide a finger: the lens goes along
// its outline from corner to corner, and the pane beside it rolls to what guests gave for that. Tab reaches
// it, and the arrow keys go round.
export default function Demo() {
  return (
    <figure className="w-full max-w-xl">
      <figcaption className="mb-4 text-[17px] leading-6 font-semibold">What guests say of the lake house</figcaption>
      <GlassRadarChart aria-label="What guests say of the lake house, out of ten" data={marks} x="of" xLabel="Mark for" series={[{ key: 'house', label: 'Lake house' }]} max={10} />
    </figure>
  )
}
