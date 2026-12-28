import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

// Press the keys: they write where the caret is. Shift once is one capital, twice all of them, and held as
// long as it is held. With `listen` they also go down while a real keyboard writes in the field.
export default function Demo() {
  return (
    <div className="grid w-full max-w-160 gap-4">
      <GlassField>
        <GlassFieldLabel>Message for the kitchen</GlassFieldLabel>
        <GlassTextarea inputMode="none" rows={2} defaultValue="No onions, " className="w-full" />
      </GlassField>
      <GlassVirtualKeyboard listen className="w-full" />
    </div>
  )
}
