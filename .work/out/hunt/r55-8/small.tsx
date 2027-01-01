'use client'
import { useRef, useState } from 'react'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
const o = (...w: string[]): any => w.reduceRight((c: any, l) => [{ value: l, label: l, ...(c ? { children: c } : {}) }], undefined)
const ways = [['Lisbon'], ['Portugal', 'Lisbon'], ['Europe', 'Portugal', 'Estremadura', 'Lisbon'], ['Electronics', 'Kitchen appliances', 'Dishwashers and dryers'], ['A', 'B']]
export function Casc() { return <main className="grid gap-4 p-4">{(['sm', 'md', 'lg'] as const).map((size) => ways.map((w, i) => <div key={size + i} className="flex flex-wrap items-center gap-3">{['w-24', 'w-36', 'w-52', 'w-72', '', 'w-fit'].map((c) => <GlassCascader key={c} size={size} aria-label="x" options={o(...w)} defaultValue={w} className={c} />)}<GlassCascader size={size} aria-label="x" options={o(...w)} placeholder="Choose a place" className="w-36" /></div>))}</main> }
const A = (...l: string[]) => l.map((label) => ({ value: label, label }))
export function Apps() { return <main className="flex gap-6 p-4"><GlassAppSwitcher label="Six" defaultOpen apps={A('Mail', 'Presentations', 'Spreadsheets', 'Notes', 'People', 'Billing')} /></main> }
const list = (n: number, cls: string, ok = 1e9, h = 48) => function L() { const [rows, set] = useState(() => Array.from({ length: n }, (_, i) => i + 1)); const k = useRef(0); const more = async () => { const c = ++k.current; (window as any).asked = c; await new Promise((d) => setTimeout(d, 150)); if (c < ok) { await Promise.reject(new Error('offline')) } set((a) => [...a, ...Array.from({ length: 10 }, (_, i) => a.length + i + 1)]) }; return <GlassVirtualList aria-label="L" items={rows} itemKey={(r) => r} onReachEnd={rows.length < 60 ? more : undefined} className={cls}>{(r) => <GlassItem title={'Row ' + r} />}</GlassVirtualList> }
export const Down = list(10, 'h-96 w-80'), Fits = list(4, 'h-96 w-80', 3), Nothing = list(0, 'h-96 w-80', 3), Just = list(9, 'h-96 w-80', 3)
const InTab = list(10, 'h-96 w-80', 3)
export const Tabbed = () => { const [on, set] = useState(false); return <><button role="tab" onClick={() => set(!on)}>Two</button><div hidden={!on}><InTab /></div></> }
const F: Record<string, any> = {
  radio: <RadioGroup label="R" value="b" onChange={() => {}} options={[{ value: "a", label: "A", disabled: true }, { value: "b", label: "B" }]} />, check: <Checkbox label="Yes" />, sw: <Switch label="S" />, rating: <GlassRating />, file: <GlassFileUpload />, date: <GlassDatePicker />, num: <GlassNumberInput defaultValue={0} min={0} />, tags: <GlassTagsInput defaultValue={['x']} />, listb: <GlassListbox options={[{ value: 'a', label: 'A', disabled: true }, { value: 'b', label: 'B' }]} />, tog: <GlassToggleGroup><GlassToggleGroupItem value="a" disabled>A</GlassToggleGroupItem><GlassToggleGroupItem value="b">B</GlassToggleGroupItem></GlassToggleGroup>, sign: <GlassSignaturePad />, col: <GlassColorPicker />, casc: <GlassCascader options={o('A', 'B')} />, off: <GlassInput disabled defaultValue="a" />,
}
export const Forms = () => <main className="grid grid-cols-3 gap-4 p-4">{Object.entries(F).map(([k, el]) => <GlassForm key={k} data-k={k} summary="Look at these" onSubmit={async () => ({ it: 'No.' })}><GlassField name="it"><GlassFieldLabel>{k}</GlassFieldLabel>{el}</GlassField><GlassFormSubmit>Send</GlassFormSubmit></GlassForm>)}</main>
export function Wheels() { const [v, set] = useState<any>({}); const w = (k: string, options: any[], d?: any) => <div key={k}><b data-v={k}>{String(v[k])}</b><GlassWheelPicker aria-label={k}><GlassWheel aria-label={k} options={options} defaultValue={d} onValueChange={(x: any) => set((o: any) => ({ ...o, [k]: x }))} /></GlassWheelPicker></div>; const n = (a: number, s = 1, b = 60) => Array.from({ length: Math.ceil((b - a) / s) }, (_, i) => a + i * s)
  return <main className="flex gap-4 p-4">{w('five', n(0, 5).map((i) => String(i).padStart(2, '0')))}{w('months', n(1, 1, 13).map((i) => i + '月'))}{w('years', n(1990, 1, 2031), 2026)}{w('size', ['36', '36.5', '37', '37.5', '38', '40'])}{w('names', ['Amber', 'Azure', 'Blue', '3D', '4K'])}{w('kg', n(40, 1, 200).map((i) => i + ' kg'), '70 kg')}</main> }
export const Cross = () => <main className="grid gap-4 p-6">{(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex flex-wrap gap-6"><GlassInput size={s} type="search" aria-label="a" defaultValue="Words" className="w-52" /><GlassInput size={s} type="search" disabled aria-label="a" defaultValue="Words" className="w-52" /><GlassInput size={s} type="search" readOnly aria-label="a" defaultValue="Words" className="w-52" /><GlassInput size={s} type="search" clearable={false} aria-label="a" defaultValue="Words" className="w-52" /></div>)}</main>
