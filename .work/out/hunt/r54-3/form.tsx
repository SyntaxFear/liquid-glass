// The form's own ways with the repair in: an input, a select, a checkbox, a radio group, a pad, an icon refused by the server, one after the other.
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
const W: Record<string, React.ReactNode> = {
  input: <GlassInput defaultValue="a" />, textarea: <GlassTextarea defaultValue="a" />, select: <GlassSelect label="S" options={[{ value: 'a', label: 'A' }]} defaultValue="a" />,
  pad: <GlassXYPad />, gradient: <GlassGradientPicker />, icon: <GlassIconPicker icons={[{ name: 'a', icon: <i>a</i> }]} defaultValue="a" />, keys: <GlassShortcutRecorder defaultValue="mod+k" />,
  seat: <GlassSeatPicker rows={[{ label: 'A', seats: ['A1', 'A2'] }]} taken={['A1']} defaultValue={['A2']} />,
}
export const All = () => <div className="grid gap-4">{Object.entries(W).map(([k, el]) => <GlassForm key={k} data-k={k} onSubmit={async () => { await new Promise((r) => setTimeout(r, 200)); return { it: 'No.' } }}><GlassField name="it"><GlassFieldLabel>{k}</GlassFieldLabel>{el}</GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>)}</div>
