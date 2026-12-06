import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'

const known = ['Bread', 'Cheese', 'Coriander', 'Garlic', 'Mushrooms', 'Pomegranate', 'Tarragon', 'Walnuts']

// Write a few letters: ↓ goes into the list, Enter takes what is written, in it or not. What is taken
// already is no longer offered.
export default function Demo() {
  return (
    <div className="flex h-[26rem] w-80 max-w-full items-start">
      <GlassField name="pantry">
        <GlassFieldLabel>What is in the kitchen</GlassFieldLabel>
        <GlassTagsInput suggestions={known} defaultValue={['Aubergines', 'Walnuts']} placeholder="Add an ingredient" className="w-full" />
      </GlassField>
    </div>
  )
}
