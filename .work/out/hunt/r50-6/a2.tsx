import { useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const log = (s: any) => ((window as any).said ??= []).push(typeof s === 'string' ? s : JSON.stringify(s))
export function TUsage() {
  const [columns, setColumns] = useState<string[]>([])
  return <GlassTransferList
    aria-label="Columns of the report"
    options={[
      { value: 'name', label: 'Name' },
      { value: 'city', label: 'City' },
      { value: 'total', label: 'Total' },
    ]}
    value={columns}
    onValueChange={(c) => { log(c); setColumns(c) }}
  />
}
const people = ['Ana Beridze', 'Bo Lind', 'Carla Mas', 'Dina Said', 'Emre Kaya', 'Finn Aho', 'Gia Lomidze', 'Hana Mori', 'Ivo Pek', 'Juan Ruiz', 'Kai Berg', 'Lea Roth'].map((label, i) => ({ value: 'p' + i, label, description: i % 2 ? 'Design' : 'Sales', disabled: i === 1, trailing: i === 0 ? 'Lead' : undefined }))
export function TForm() {
  const [out, set] = useState('')
  return <form onSubmit={(e) => { e.preventDefault(); set(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassField name="team" required><GlassFieldLabel>Team</GlassFieldLabel><GlassTransferList options={people} filterable toLabel="In the team" className="h-80" empty={<b>Nobody</b>} /><GlassFieldError>Take one</GlassFieldError></GlassField>
    <GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton><output>{out}</output></form>
}
export function XUsage() {
  return <GlassXYPad
    aria-label="Filter"
    x={{ label: 'Cutoff' }}
    y={{ label: 'Resonance' }}
    onValueChange={({ x, y }) => log(x + '/' + y)}
  />
}
export function XProduct() {
  const [v, set] = useState({ x: 20, y: -10 })
  const [out, s] = useState('')
  return <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Light</GlassSheetTitle><form id="f" onSubmit={(e) => { e.preventDefault(); s(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassField><GlassFieldLabel>Spot</GlassFieldLabel><GlassXYPad className="h-56 w-full" color="#ff375f" value={v} defaultValue={{ x: 0, y: 0 }} onValueChange={(n) => { log('c' + n.x + '/' + n.y); set(n) }} onValueCommit={(n) => log('K' + n.x + '/' + n.y)} x={{ label: 'Pan', min: -90, max: 90, step: 5, name: 'pan', format: (n) => n + '°' }} y={{ label: 'Tilt', min: -45, max: 45, name: 'tilt', format: { style: 'unit', unit: 'degree' } }} /></GlassField>
    <GlassButton type="submit">Save</GlassButton><GlassButton type="reset">Reset</GlassButton><output>{out}</output></form>
    <GlassXYPad showValue={false} className="h-40 w-40" readOnly aria-label="ro" /><GlassXYPad showValue={false} disabled className="h-40 w-40" aria-label="off" /></GlassSheetContent></GlassSheet>
}
