import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'

// Four shapes. The ZIP code is whole with five digits and becomes the long form with the sixth. The serial
// number can be pasted with its SN or without. The month has a hint of its own, as long as its mask, and the
// address takes only 0 to 9 and A to F.
export default function Demo() {
  return (
    <div className="grid w-full max-w-lg gap-5 sm:grid-cols-2">
      <GlassField name="zip">
        <GlassFieldLabel>ZIP code</GlassFieldLabel>
        <GlassMaskedInput mask={['#####', '#####-####']} autoComplete="postal-code" defaultValue="94103" className="w-full" />
      </GlassField>
      <GlassField name="serial">
        <GlassFieldLabel>Serial number</GlassFieldLabel>
        <GlassMaskedInput mask="SN-####-####" defaultValue="2026" className="w-full" />
      </GlassField>
      <GlassField name="month">
        <GlassFieldLabel>First month</GlassFieldLabel>
        <GlassMaskedInput mask="##/####" placeholder="MM/YYYY" className="w-full" />
      </GlassField>
      <GlassField name="device">
        <GlassFieldLabel>Address of the device</GlassFieldLabel>
        <GlassMaskedInput mask="hh:hh:hh:hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} uppercase defaultValue="3C22FB" className="w-full" />
      </GlassField>
    </div>
  )
}
