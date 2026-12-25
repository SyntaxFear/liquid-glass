import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'

// gradient-ok: a gradient is what is chosen here.
const presets = [
  { value: 'linear-gradient(90deg, #ff2d55, #6155f5)', label: 'Evening' },
  { value: 'linear-gradient(135deg, #00c3d0, #0088ff, #6155f5)', label: 'Lagoon' },
  { value: 'linear-gradient(180deg, #ffcc00, #ff8d28, #ff383c)', label: 'Sunrise' },
  { value: 'radial-gradient(circle, #fdf3e1, #ff8d28)', label: 'Lamp' },
  { value: 'linear-gradient(45deg, #34c759, #00c3d0)', label: 'Meadow' },
  { value: 'conic-gradient(from 0deg, #ff383c, #ffcc00, #34c759, #0088ff, #ff383c)', label: 'Wheel' },
]

// Press the button: the pane swells out of it. Drag a drop on the bar, or press between two for one more colour;
// what is under the bar is Color Picker's own, for the colour that is picked. Delete takes one away.
export default function Demo() {
  return (
    <div className="flex h-[36rem] w-72 max-w-full flex-col pt-4">
      <GlassField name="cover">
        <GlassFieldLabel>Cover of the album</GlassFieldLabel>
        <GlassGradientPicker size="lg" presets={presets} className="w-full" />
      </GlassField>
    </div>
  )
}
