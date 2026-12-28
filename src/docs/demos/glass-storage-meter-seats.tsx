import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

const TEAMS = [
  { label: 'Design', value: 9 },
  { label: 'Sales', value: 14 },
  { label: 'Support', value: 11 },
]

// Not only disks: anything there is so much room for. `format` writes the sizes, `valueLabel` the line over the end
// of the bar, and `freeLabel` says what is left.
export default function Demo() {
  return (
    <GlassCard className="w-full max-w-md p-6">
      <GlassStorageMeter size="lg" label="Seats" max={40} data={TEAMS} format={String} valueLabel={(used, max) => `${used} of ${max} taken`} freeLabel="Open" />
    </GlassCard>
  )
}
