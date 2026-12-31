import { useState } from 'react'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
// A gate at a car park: the visitor writes his plate on the screen, there is no other keyboard.
export function Gate() {
  const [plate, setPlate] = useState(''), [sent, setSent] = useState('')
  return <form className="grid w-full max-w-160 gap-4" onSubmit={(e) => { e.preventDefault(); setSent(plate) }}>
    <GlassField name="plate"><GlassFieldLabel>Number plate</GlassFieldLabel><GlassMaskedInput inputMode="none" mask="@@-###-@@" uppercase value={plate} onValueChange={setPlate} className="w-full" /></GlassField>
    <GlassVirtualKeyboard className="w-full" labels={{ enter: 'Open' }} /><p id="sent">{sent}</p>
  </form>
}
export const Others = () => <div className="grid w-full max-w-160 gap-4"><GlassMaskedInput aria-label="Own" inputMode="none" mask="@@-###-@@" uppercase /><GlassPhoneInput aria-label="Tel" inputMode="none" defaultCountry="GE" /><GlassCardInput /><GlassCodeEditor aria-label="Code" defaultValue="" /><GlassVirtualKeyboard className="w-full" /></div>
