import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'

const presets = [
  { label: 'Now', value: (now: string) => now },
  { label: 'Noon', value: '12:00' },
]

// `variant="columns"` is for any time, part by part. Press a clock and use the keys: ↑ and ↓ choose as they
// go, ← and → change column, Enter is done. The second field keeps a 24 hour clock, with its seconds.
export default function Demo() {
  return (
    <div className="h-[27rem] w-full max-w-lg">
      <GlassFieldRow>
        <GlassField name="wake">
          <GlassFieldLabel>Wake me at</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={12} defaultValue="06:45" presets={presets} className="w-full" />
        </GlassField>
        <GlassField name="split">
          <GlassFieldLabel>First runner passes</GlassFieldLabel>
          <GlassTimePicker variant="columns" hourCycle={24} withSeconds defaultValue="14:07:30" className="w-full" />
          <GlassFieldHint>To five seconds; type any other.</GlassFieldHint>
        </GlassField>
      </GlassFieldRow>
    </div>
  )
}
