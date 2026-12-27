import { GlassHeatmap } from '@/components/liquid-glass/glass-heatmap'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const places = ['Batumi', 'Tbilisi', 'Gudauri', 'Mestia']
const degrees = [
  [6, 6, 8, 12, 16, 20, 23, 23, 20, 16, 12, 8],
  [2, 4, 8, 13, 18, 22, 25, 25, 20, 14, 8, 4],
  [-10, -10, -6, 0, 5, 9, 12, 12, 8, 3, -3, -8],
  [-6, -4, 1, 7, 12, 15, 18, 18, 13, 8, 2, -4],
]

// Values on both sides of zero take two colours by themselves: here the blue is frost and the orange is
// warmth, the further from zero the stronger. `tone` is over the middle, `belowTone` under it.
export default function Demo() {
  return (
    <GlassPanel className="flex w-full max-w-2xl flex-col gap-5 p-6">
      <h3 className="text-[17px] leading-6 font-semibold">Mean temperature</h3>
      <GlassHeatmap aria-label="Mean temperature" rows={places} columns={months} data={degrees} tone="orange" belowTone="blue" format={{ style: 'unit', unit: 'celsius' }} />
    </GlassPanel>
  )
}
