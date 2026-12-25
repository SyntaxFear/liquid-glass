import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'

const sensors = [
  { name: 'Hall', charge: 88 },
  { name: 'Kitchen', charge: 64 },
  { name: 'Garden', charge: 23 },
  { name: 'Garage', charge: 7 },
  { name: 'Attic', charge: null },
]

// Many in one pane: `sm` with `tube={false}` is a plain ring, light enough for hundreds. The attic has not
// said anything yet, so it shows a dash and an empty ring, which is not the same as zero.
export default function Demo() {
  return (
    <GlassPanel className="flex w-full max-w-lg flex-wrap justify-center gap-x-6 gap-y-5 p-6">
      {sensors.map(({ name, charge }) => (
        <GlassGauge
          key={name}
          size="sm"
          tube={false}
          label={name}
          value={charge}
          format={{ style: 'percent' }}
          emptyLabel="Not heard from"
          zones={[
            { from: 0, label: 'Change it', tone: 'red' },
            { from: 15, label: 'Low', tone: 'orange' },
            { from: 30, label: 'Good', tone: 'green' },
          ]}
        />
      ))}
    </GlassPanel>
  )
}
