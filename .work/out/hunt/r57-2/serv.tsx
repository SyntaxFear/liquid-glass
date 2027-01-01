import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
const d = { width: 400, height: 200, strokes: [{ color: '#f00', points: [[10, 10, 4], [90, 90, 4]] as [number, number, number][] }] }
const F = ({ name, children }: any) => <GlassForm className="m-6 max-w-sm" onSubmit={async () => ({ [name]: 'The server does not like it.' })}><GlassField name={name}><GlassFieldLabel>{name}</GlassFieldLabel>{children}<GlassFieldError match="valueMissing">Missing.</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>
export const Drawing = () => <F name="drawing"><GlassDrawingCanvas required defaultValue={d} /></F>
export const Signature = () => <F name="signature"><GlassSignaturePad required /></F>
export const Duration = () => <F name="duration"><GlassDurationPicker required defaultValue={3600000} /></F>
export const Keypad = () => <F name="keypad"><GlassNumberKeypad required defaultValue="12" /></F>
export const Recorder = () => <F name="recorder"><GlassShortcutRecorder required defaultValue="mod+k" /></F>
