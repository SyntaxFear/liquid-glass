import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'

const stops = [
  { value: 'kazbegi', label: 'Kazbegi', description: 'Mountains, 3 h' },
  { value: 'kutaisi', label: 'Kutaisi', description: 'Old town, 3 h' },
  { value: 'mestia', label: 'Mestia', description: 'Towers, 8 h' },
  { value: 'sighnaghi', label: 'Sighnaghi', description: 'Vineyards, 2 h' },
  { value: 'batumi', label: 'Batumi', description: 'Sea, 6 h' },
]
const languages = ['Arabic', 'English', 'French', 'Georgian', 'German', 'Hindi', 'Japanese', 'Spanish', 'Turkish'].map((label) => ({ value: label, label }))

// Three stops are the most: choose a third, and the others dim while the list says why. The second
// field never grows: in place of the chips it says how many are chosen.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-80 max-w-full flex-col gap-6">
      <GlassField name="stops">
        <GlassFieldLabel>Stops</GlassFieldLabel>
        <GlassMultiSelect options={stops} defaultValue={['kazbegi', 'sighnaghi']} max={3} maxLabel={(max) => `A week has room for ${max}`} placeholder="Add a stop" className="w-full" />
      </GlassField>
      <GlassField name="languages">
        <GlassFieldLabel>Languages of the guide</GlassFieldLabel>
        <GlassMultiSelect options={languages} defaultValue={['English', 'Georgian', 'Turkish']} summary={(count) => `${count} ${count === 1 ? 'language' : 'languages'}`} placeholder="Any" className="w-full" />
        <GlassFieldHint>One of them is enough.</GlassFieldHint>
      </GlassField>
    </div>
  )
}
