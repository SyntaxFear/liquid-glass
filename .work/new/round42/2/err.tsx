import { useState } from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const rows = [{ label: 'A', seats: ['A1', 'A2', null, 'A3'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3'] }]
const opts = ['a', 'b', 'c'].map((value) => ({ value, label: value.toUpperCase() }))
export function All() {
  const [v, set] = useState<string[]>([])
  return <GlassForm className="max-w-xl" onSubmit={() => ({ seats: 'No seats', own: 'No own', list: 'No list', keys: 'No keys', text: 'No text' })}>
    <GlassField name="seats"><GlassFieldLabel>Yours</GlassFieldLabel><GlassSeatPicker rows={rows} value={v} onValueChange={set} /></GlassField>
    <GlassField name="own"><GlassFieldLabel>Own</GlassFieldLabel><GlassSeatPicker rows={rows} /></GlassField>
    <GlassField name="list"><GlassFieldLabel>List</GlassFieldLabel><GlassTransferList options={opts} /></GlassField>
    <GlassField name="keys"><GlassFieldLabel>Keys</GlassFieldLabel><GlassShortcutRecorder defaultValue="mod+k" /></GlassField>
    <GlassField name="text"><GlassFieldLabel>Text</GlassFieldLabel><GlassInput /></GlassField>
    <GlassFormSubmit>Send</GlassFormSubmit>
  </GlassForm>
}
