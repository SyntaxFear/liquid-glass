import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

// Two keys of its own beside the space bar. The last one sends the form, as it does on a real keyboard: with
// half an address the field says so, with a whole one the receipt is on its way.
export default function Demo() {
  return (
    <GlassForm className="max-w-120" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="email">
        <GlassFieldLabel>Send the receipt to</GlassFieldLabel>
        <GlassInput type="email" inputMode="none" required defaultValue="mina@example" className="w-full" />
        <GlassFieldError match="valueMissing">Enter an address.</GlassFieldError>
        <GlassFieldError match="typeMismatch">That is not an address yet.</GlassFieldError>
      </GlassField>
      <GlassFormMessage sent="The receipt is on its way." className="ps-4" />
      <GlassVirtualKeyboard size="sm" extra={['@', '.com']} labels={{ enter: 'send' }} className="w-full" />
    </GlassForm>
  )
}
