import { useState } from 'react'
export const Nothing = () => { useState(0); return null }
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
const w = globalThis as any
const log = (...a: any[]) => void (w.heard ??= []).push(a.join(' '))
/** A till: a name and an amount, the keyboard at the foot. */
export const Till = () => { const [v, set] = useState(''); return <div className="grid gap-3"><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput inputMode="none" value={v} onChange={(e: any) => { log('v', e.target.value); set(e.target.value) }} className="w-full" /></GlassField><GlassField><GlassFieldLabel>Note</GlassFieldLabel><GlassInput inputMode="none" className="w-full" data-note="" /></GlassField><GlassVirtualKeyboard className="w-full" extra={['@']} /></div> }
/** A field that opens a sheet with the keyboard at its foot. */
export const TillSheet = () => <GlassSheet side="bottom"><GlassSheetTrigger>Write</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Write</GlassSheetTitle><GlassInput aria-label="Text" inputMode="none" className="w-full" /><GlassVirtualKeyboard className="w-full" /></GlassSheetContent></GlassSheet>
export const TillFruit = () => <div className="grid gap-3"><GlassCombobox aria-label="Fruit" inputMode="none" options={['Apple', 'Apricot', 'Pear', 'Plum'].map((x) => ({ value: x, label: x }))} className="w-full" {...{} as any} /><GlassVirtualKeyboard className="w-full" /></div>
export const TillFoot = () => <div className="grid gap-3"><GlassCombobox aria-label="Fruit" inputMode="none" options={['Apple', 'Apricot', 'Pear', 'Plum'].map((x) => ({ value: x, label: x }))} className="w-full" {...{} as any} /><div className="h-56" /><GlassVirtualKeyboard className="w-full" /></div>
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassFlowDiagram } from '@/components/liquid-glass/glass-flow-diagram'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const house: GlassGanttTask[] = [
  { value: 'plan', label: 'Drawings', start: '2026-10-05', end: '2026-10-09', progress: 100, description: 'Lena, with the town hall' },
  { value: 'roof', label: 'Roof', start: '2026-10-12', end: '2026-10-21', progress: 60, after: 'plan' },
  { value: 'windows', label: 'Windows', start: '2026-10-14', end: '2026-10-23', progress: 20, after: 'plan', tone: 'orange' },
  { value: 'walls', label: 'Walls and floors', start: '2026-10-26', end: '2026-11-04', progress: 0, after: ['roof', 'windows'] },
  { value: 'in', label: 'Move in', start: '2026-11-13', milestone: true, after: 'walls', tone: 'green' },
]
export const Gantt = () => { const [t, set] = useState(house); return <div className="grid gap-3"><GlassGanttChart aria-label="The house" tasks={t} onTasksChange={(n) => { log('tasks'); set(n) }} onTaskChange={(a) => log('task', a.value, a.start, a.end ?? '')} onActiveChange={(a) => log('active', a)} now="2026-10-16" /><GlassButton onClick={() => { log('reset'); set(house) }}>Reset</GlassButton></div> }
export const Flow = () => { const [a, set] = useState<any>(null); return <div className="grid gap-3"><GlassFlowDiagram aria-label="Room" nodes={[{ id: 'ask', label: 'A guest asks', description: 'By letter, by phone or on the site.' }, { id: 'free', label: 'Room free?', description: 'The calendar knows.' }, { id: 'offer', label: 'Send an offer', description: 'With the price of every night.' }, { id: 'other', label: 'Offer other nights' }]} data={[{ from: 'ask', to: 'free' }, { from: 'free', to: 'offer', label: 'Yes' }, { from: 'free', to: 'other', label: 'No' }]} {...{ onActiveChange: (x: any) => { log('active', JSON.stringify(x)); set(x) } } as any} /><GlassButton onClick={() => log('edit')}>Edit</GlassButton><output data-a="">{JSON.stringify(a)}</output></div> }
import { GlassShoppingCart, type GlassShoppingCartItem } from '@/components/liquid-glass/glass-shopping-cart'
const things: GlassShoppingCartItem[] = [{ id: 'mug', title: 'Enamel mug', description: 'Sea blue', price: 24, quantity: 2 }, { id: 'lamp', title: 'Reading lamp', description: 'Poppy red', price: 89.5, max: 3 }, { id: 'book', title: 'Field notebook', description: 'Lined, 96 pages', price: 6.8 }, { id: 'pen', title: 'Pen', price: 3 }]
/** A cart whose server is slow, whose first payment is refused. */
export const Cart = () => { const [items, set] = useState(things); const [n, setN] = useState(0); return <GlassShoppingCart variant="bare" title={null} aria-label="Cart" items={items} adjustments={[{ label: 'Delivery', amount: 4.5 }]} onQuantityChange={(id, q) => { log('q', id, q); set((a) => a.map((x) => x.id === id ? { ...x, quantity: q } : x)) }} onRemove={(id) => { log('rm', id); return new Promise<void>((d) => setTimeout(() => { set((a) => a.filter((x) => x.id !== id)); d() }, 700)) }} onCheckout={() => { log('pay'); setN(n + 1); return new Promise<void>((d, no) => setTimeout(() => n ? (d(), setTimeout(() => set([]), 900)) : no(new Error('no')), 900)) }} /> }
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
export const Zone = () => { const [v, set] = useState<any>('Asia/Tbilisi'); return <div className="grid gap-3"><GlassField><GlassFieldLabel>Zone</GlassFieldLabel><GlassTimeZonePicker value={v} onValueChange={(x: any) => { log('zone', x); set(x) }} className="w-full" /></GlassField><GlassButton onClick={() => log('save', v)}>Save</GlassButton></div> }
export const Flows = () => { const [a, set] = useState<any>(null); return <div className="grid gap-3"><GlassSankeyChart aria-label="Month" data={[{ from: 'Salary', to: 'Budget', value: 3200 }, { from: 'Garden flat', to: 'Budget', value: 900 }, { from: 'Budget', to: 'Home', value: 1750 }, { from: 'Budget', to: 'Food', value: 780 }, { from: 'Budget', to: 'Travel', value: 420 }, { from: 'Budget', to: 'Savings', value: 1150 }, { from: 'Home', to: 'Rent', value: 1300 }, { from: 'Home', to: 'Power', value: 450 }]} active={a} onActiveChange={(x: any) => { log('active', JSON.stringify(x)); set(x) }} /><GlassButton onClick={() => log('edit')}>Edit</GlassButton><output data-a="">{JSON.stringify(a)}</output></div> }
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassShareSheet } from '@/components/liquid-glass/glass-share-sheet'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
export const Disk = () => { const [n, set] = useState(0); const d = [{ label: 'Photos and films', value: 41e9 }, { label: 'Apps', value: 23e9 }, { label: 'Messages', value: 9e9 }, { label: 'Mail', value: 3e9 }, { label: 'Music', value: 6e9 }, { label: 'System', value: 12e9 }, { label: 'Books', value: 1e9 }, { label: 'Other files', value: 2e9 }]; return <div className="grid gap-4"><GlassStorageMeter label="iPhone of Nino" data={n ? d.slice(n) : d} max={128e9} /><GlassButton onClick={() => { log('free'); set((x) => x + 1) }}>Free some</GlassButton></div> }
