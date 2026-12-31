import { useState, useRef } from 'react'
import { GlassAskButton } from '@/components/liquid-glass/glass-ask-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
export function Ask() {
  const [open, set] = useState<string | null>(null)
  return <div className="flex flex-col items-start gap-6 p-40"><GlassAskButton label="Choose" pendingLabel="Wait" successLabel="Done" errorLabel="Did not work" onAsk={() => { log('ask'); return false }} data-b="ask" />
    <GlassButton data-b="sheet" onClick={() => { log('sheet'); set('sheet') }}>Sheet</GlassButton><GlassButton data-b="dialog" onClick={() => { log('dialog'); set('dialog') }}>Dialog</GlassButton><button data-b="plain" onClick={() => { log('plain'); set('sheet') }}>Plain</button>
    <GlassSheet open={open === 'sheet'} onOpenChange={(o) => { log('open', o); if (!o) set(null) }}><GlassSheetContent><GlassSheetTitle>Pay</GlassSheetTitle></GlassSheetContent></GlassSheet><GlassDialog open={open === 'dialog'} onOpenChange={(o) => { log('open', o); if (!o) set(null) }}><GlassDialogContent><GlassDialogTitle>Pay</GlassDialogTitle></GlassDialogContent></GlassDialog></div>
}
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassProductCard } from '@/components/liquid-glass/glass-product-card'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDialogClose, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSheetClose, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const T = createToaster()
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="${c}"/><circle cx="300" cy="200" r="90" fill="white"/></svg>`)}`

/** A plan of a flat with things to do on it: added by a press on the picture, renamed and removed on their card, brought back by the toast, shown by a tour; two floors by tabs. */
export function Floor() {
  const [floor, setFloor] = useState('a'); const [all, set] = useState([{ id: 'sink', floor: 'a', x: 20, y: 25, name: 'Sink drips' }, { id: 'lamp', floor: 'a', x: 96, y: 90, name: 'Lamp' }, { id: 'door', floor: 'b', x: 50, y: 50, name: 'Door' }]); const [tour, setTour] = useState(false); const [open, setOpen] = useState<string | null>(null)
  const here = all.filter((p) => p.floor === floor)
  return <div className="flex w-full max-w-md flex-col items-start gap-4"><div className="flex gap-2"><GlassTabs aria-label="Floor" value={floor} onValueChange={(v: any) => { setFloor(v); setOpen(null) }} options={[{ value: 'a', label: 'Ground' }, { value: 'b', label: 'First' }] as any} /><GlassButton onClick={() => setTour(true)}>Show</GlassButton></div>
    <GlassHotspots aria-label="Plan"><img alt="Plan" src={pic(floor === 'a' ? '#3d5a80' : '#81b29a')} className="w-full rounded-3xl" onClick={(e) => { const b = e.currentTarget.getBoundingClientRect(), id = 'n' + all.length; log('add', id); set((l) => [...l, { id, floor, x: ((e.clientX - b.left) / b.width) * 100, y: ((e.clientY - b.top) / b.height) * 100, name: 'New' }]); setOpen(id) }} />
      {here.map((p) => <GlassHotspot key={p.id} id={'spot-' + p.id} x={p.x} y={p.y} label={p.name} open={open === p.id} onOpenChange={(o) => { log('open', p.id, o); setOpen((n) => (o ? p.id : n === p.id ? null : n)) }}><h3 className="font-semibold"><GlassEditableText label="Name" value={p.name} onValueChange={(name) => { log('name', name); set((l) => l.map((q) => (q.id === p.id ? { ...q, name } : q))) }} /></h3><p>Since May</p>
        <GlassPopconfirm title="Remove it?" confirmLabel="Remove" cancelLabel="Keep" tone="red" onConfirm={() => { const was = all; log('gone', p.id); set((l) => l.filter((q) => q.id !== p.id)); T('Removed', { action: { label: 'Undo', onAction: () => { set(was) } } }) }}>Take away</GlassPopconfirm><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>)}</GlassHotspots>
    <ul>{here.map((p) => <li key={p.id}><button data-row={p.id} onClick={() => setOpen(p.id)}>{p.name}</button></li>)}</ul>
    <GlassTour open={tour} onOpenChange={setTour} steps={[{ target: '#spot-sink', title: 'A point', interactive: true }, { target: '#spot-lamp', title: 'Another' }]} /><GlassToaster toaster={T} /></div>
}

const COLS = ['Name', 'Price', 'Stock', 'Colour', 'Weight', 'Maker'].map((label) => ({ value: label.toLowerCase(), label }))
/** The columns of a table: chosen in a dialog that may be left without saving, from presets by a select, taken back by the toast, sent as a form. */
export function Columns() {
  const [cols, setCols] = useState(['name', 'price']); const [draft, setDraft] = useState(cols); const [open, setOpen] = useState(false); const [preset, setPreset] = useState<string | null>(null)
  return <div className="flex w-full max-w-2xl flex-col items-start gap-4"><GlassButton onClick={() => { setDraft(cols); setOpen(true) }}>Columns</GlassButton>
    <GlassDataTable aria-label="Things" data={[{ id: '1', name: 'Mug', price: 4, stock: 2, colour: 'Blue', weight: 300, maker: 'Ana' }]} columns={cols.map((c) => ({ accessor: c, header: c })) as any} />
    <GlassDialog open={open} onOpenChange={setOpen}><GlassDialogContent><GlassDialogTitle>Columns</GlassDialogTitle><form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); const was = cols; log('sent', new FormData(e.currentTarget).getAll('cols').join()); setCols(draft); setOpen(false); T('Saved', { action: { label: 'Undo', onAction: () => setCols(was) } }) }}>
      <GlassSelect label="Preset" options={[{ value: 'short', label: 'Short' }, { value: 'all', label: 'Everything' }]} value={preset} onValueChange={(v) => { setPreset(v); setDraft(v === 'all' ? COLS.map((c) => c.value) : ['name']) }} />
      <GlassTransferList filterable aria-label="Columns" name="cols" required options={COLS} value={draft} onValueChange={(v) => { log('list', v.join()); setPreset(null); setDraft(v) }} toLabel="Shown" /><div className="flex gap-2"><GlassDialogClose>Cancel</GlassDialogClose><GlassButton type="submit">Save</GlassButton></div></form></GlassDialogContent></GlassDialog><GlassToaster toaster={T} /></div>
}

/** A report asked for: from which month to which, in a sheet's form; the end goes along with the beginning; a switch takes the end away; reset. */
export function Report() {
  const [from, setFrom] = useState<string | null>('2026-10'); const [to, setTo] = useState<string | null>(null); const [still, setStill] = useState(false)
  return <GlassSheet><GlassSheetTrigger>Report</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Report</GlassSheetTitle><form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)].map((x) => x.join('=')).join('&')) }} onReset={() => { setFrom('2026-10'); setTo(null); setStill(false) }}>
    <GlassField name="from"><GlassFieldLabel>From</GlassFieldLabel><GlassMonthPicker required value={from} max="2026-12" today="2026-12-31" onValueChange={(v) => { log('from', v); setFrom(v); if (to && v && to < v) setTo(null) }} className="w-full" /></GlassField>
    <Switch label="Until today" checked={still} onChange={(v: boolean) => { setStill(v); if (v) setTo(null) }} />
    <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassMonthPicker required={!still} disabled={still} min={from ?? undefined} max="2026-12" today="2026-12-31" value={to} onValueChange={(v) => { log('to', v); setTo(v) }} className="w-full" /><GlassFieldError match="valueMissing">Choose the end</GlassFieldError></GlassField>
    <div className="flex gap-2"><GlassButton type="reset">Reset</GlassButton><GlassButton type="submit">Make it</GlassButton><GlassSheetClose>Close</GlassSheetClose></div></form></GlassSheetContent></GlassSheet>
}

const SHOP = [{ id: 'mug', name: 'Mug', c: '#e07a5f', price: 24 }, { id: 'bowl', name: 'Bowl', c: '#81b29a', price: 30 }, { id: 'jug', name: 'Jug', c: '#3d5a80', price: 45 }, { id: 'pan', name: 'Pan', c: '#f2cc8f', price: 60 }]
/** A row of things in a carousel: a quick view of one in a dialog with sizes that change its price, compared by a toggle on the picture and the bar at the foot; adding asks to sign in the first time. */
export function Shop() {
  const [seen, setSeen] = useState<string | null>(null); const [size, setSize] = useState('s'); const [cmp, setCmp] = useState<string[]>([]); const [who, setWho] = useState(false); const [ask, setAsk] = useState<((ok: boolean) => void) | null>(null)
  const add = async (id: string) => { log('add', id); if (!who) { const ok = await new Promise<boolean>((r) => setAsk(() => r)); if (!ok) return false; setWho(true) } await wait(300); log('added', id); return true }
  const one = SHOP.find((s) => s.id === seen)
  return <div className="flex w-full flex-col gap-4"><GlassCarousel aria-label="Things" slideSize="220px"><GlassCarouselSlides>{SHOP.map((s) => <GlassCarouselItem key={s.id}><div data-card={s.id}><GlassProductCard title={s.name} description="By hand" href={'#' + s.id} price={s.price} media={<img src={pic(s.c)} alt={s.name} />} mediaAction={<GlassToggle size="sm" icon={<b>=</b>} aria-label={'Compare ' + s.name} pressed={cmp.includes(s.id)} onPressedChange={(p: boolean) => setCmp((l) => (p ? [...l, s.id] : l.filter((x) => x !== s.id)))} />} onAdd={() => add(s.id)}><GlassButton size="sm" className="relative z-2" onClick={() => { setSize('s'); setSeen(s.id) }}>Look</GlassButton></GlassProductCard></div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>
    <GlassDialog open={!!one} onOpenChange={(o) => !o && setSeen(null)}><GlassDialogContent><GlassDialogTitle>{one?.name}</GlassDialogTitle>{one && <><GlassChoiceCardGroup aria-label="Size" value={size} onValueChange={(v: any) => setSize(v)}><GlassChoiceCard value="s" title="Small" /><GlassChoiceCard value="l" title="Large" /></GlassChoiceCardGroup><GlassProductCard title={`${one.name}, ${size}`} price={one.price + (size === 'l' ? 10 : 0)} onAdd={() => add(one.id + size)} /></>}</GlassDialogContent></GlassDialog>
    <GlassDialog open={!!ask} onOpenChange={(o) => { if (!o) { ask?.(false); setAsk(null) } }}><GlassDialogContent><GlassDialogTitle>Sign in</GlassDialogTitle><GlassButton onClick={() => { ask?.(true); setAsk(null) }}>As Ana</GlassButton></GlassDialogContent></GlassDialog>
    <GlassActionBar count={cmp.length} onClear={() => setCmp([])}><GlassToolbarButton label="Compare" onSelect={() => log('compare', cmp.join())} /></GlassActionBar></div>
}
