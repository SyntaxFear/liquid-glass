import { useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
const O = ['Name', 'City', 'Total', 'Date'].map((l) => ({ value: l, label: l }))
const F = ({ children }: any) => <div className="max-w-xl p-4"><GlassForm className="flex flex-col gap-3" onSubmit={async () => { await new Promise((d) => setTimeout(d, 300)); return { it: 'The server says no.' } }}><GlassField name="it"><GlassFieldLabel>It</GlassFieldLabel>{children}<GlassFieldError /></GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></div>
export function List() { const [v, set] = useState<string[]>([]); return <div className="p-4"><GlassTransferList aria-label="Columns" value={v} onValueChange={(x) => { ((window as any).said ??= []).push(x.join('+')); set(x) }} options={['Name', 'City', 'Total', 'Date', 'Tax', 'Shop', 'Code', 'Note', 'Unit', 'Till', 'Clerk', 'Bin'].map((l) => ({ value: l, label: l }))} /></div> }
export function All() { return <F><GlassTransferList options={O} defaultValue={O.map((o) => o.value)} /></F> }
export function Some() { return <F><GlassTransferList options={O} defaultValue={['City']} /></F> }
export function Filter() { return <F><GlassTransferList filterable options={O} defaultValue={O.map((o) => o.value)} /></F> }
export function Box() { return <F><GlassListbox options={O} defaultValue="City" /></F> }
export function Boxes() { return <F><GlassListbox multiple options={O} defaultValue={['City']} /></F> }
export function Words() { return <F><GlassTextarea defaultValue="x" /></F> }
export function Sign() { return <F><GlassSignaturePad /></F> }
