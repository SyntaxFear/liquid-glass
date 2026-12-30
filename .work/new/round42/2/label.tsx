import { useState } from 'react'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
const rows = [{ label: 'A', seats: ['A1', 'A2', null, 'A3'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3'] }]
export function Seat() {
  const [v, set] = useState<string[]>([]), [sent, setSent] = useState('')
  return <GlassForm onSubmit={(x: any) => { setSent(JSON.stringify(x)); return { errors: { seats: "Sold" } } }}><GlassField name="seats"><GlassFieldLabel>Your seats</GlassFieldLabel><GlassSeatPicker rows={rows} value={v} onValueChange={set} /><GlassFieldHint>Four</GlassFieldHint></GlassField><p data-out="">{v.join()} {sent}</p><GlassFormSubmit>Book</GlassFormSubmit></GlassForm>
}
const opts = ['a', 'b', 'c'].map((value) => ({ value, label: value.toUpperCase() }))
const F = ({ n, children }: any) => <section data-n={n}><GlassField><GlassFieldLabel>{`Label ${n}`}</GlassFieldLabel>{children}</GlassField></section>
export const Others = () => <div className="grid max-w-xl gap-6">
  <F n="transfer"><GlassTransferList options={opts} /></F><F n="shortcut"><GlassShortcutRecorder /></F>
  <F n="toggle"><GlassToggleGroup multiple><GlassToggleGroupItem value="x">X</GlassToggleGroupItem><GlassToggleGroupItem value="y">Y</GlassToggleGroupItem></GlassToggleGroup></F>
  <F n="rating"><GlassRating /></F><F n="equalizer"><GlassEqualizer /></F>
  <F n="icon"><GlassIconPanel icons={[{ name: 'anchor', icon: <i>a</i> }, { name: 'boat', icon: <i>b</i> }] as any} /></F>
  <F n="gradient"><GlassGradientPanel /></F>
  <F n="seat"><GlassSeatPicker rows={rows} /></F>
</div>
