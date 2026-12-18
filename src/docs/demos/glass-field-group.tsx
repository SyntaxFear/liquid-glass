import { GlassField, GlassFieldHint, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend } from '@/components/liquid-glass/glass-field'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

const speeds = [
  { value: 'day', label: 'Tomorrow, before noon' },
  { value: 'week', label: 'This week' },
]

// One group under one name, with a hint of its own. A control without a `label`
// of its own is named by the field.
export default function Demo() {
  return (
    <GlassFieldset className="max-w-sm">
      <GlassFieldsetLegend>Delivery</GlassFieldsetLegend>
      <GlassFieldHint>To 14 Rua da Prata, Lisbon</GlassFieldHint>
      <GlassField name="speed">
        <GlassFieldLabel>Speed</GlassFieldLabel>
        <RadioGroup direction="horizontal" options={speeds} />
      </GlassField>
      <GlassField name="tip">
        <GlassFieldLabel optional="Optional">Tip for the driver, in euros</GlassFieldLabel>
        <RangeSlider value={2} max={10} />
      </GlassField>
      <GlassField name="neighbour">
        <Checkbox label="Leave it with a neighbour" checked={false} />
        <GlassFieldHint>Or we come back the next day.</GlassFieldHint>
      </GlassField>
    </GlassFieldset>
  )
}
