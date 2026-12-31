import { useEffect, useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Switch as GlassSwitch } from '@/components/liquid-glass/controls/Switch'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
const M = 60000
const say = (...a: any[]) => ((window as any).heard ??= []).push(a.join(' '))
/** A kitchen timer: presets, the wheels, running, back. */
export function Timer() {
  const [time, setTime] = useState<number | null>(10 * M), [kind, setKind] = useState<'hm' | 'ms'>('hm'), [runs, setRuns] = useState(false)
  return <div className="flex w-80 flex-col gap-4">
    <GlassTabs aria-label="Units" value={kind} onValueChange={setKind} options={[{ value: 'hm', label: 'Hours' }, { value: 'ms', label: 'Minutes' }]} />
    <GlassToggleGroup aria-label="Preset" value={time === null ? null : String(time / M)} onValueChange={(v) => setTime(v ? +v * M : null)}>
      {['10', '30', '90'].map((n) => <GlassToggleGroupItem key={n} value={n}>{`${n} min`}</GlassToggleGroupItem>)}
    </GlassToggleGroup>
    {runs ? <p data-run>{time! / M} minutes left</p> : <GlassDurationPicker aria-label="Timer" units={kind === 'hm' ? ['hours', 'minutes'] : ['minutes', 'seconds']} value={time} onValueChange={(t) => { say('t', t / M); setTime(t) }} />}
    <GlassButton disabled={!time} onClick={() => setRuns(!runs)}>{runs ? 'Cancel' : 'Start'}</GlassButton>
    <output data-time>{String(time)}</output>
  </div>
}
const mins = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3, 5), clock = (n: number) => `${String(Math.floor(n / 60) % 24).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
/** An event: begins, lasts, ends; in a dialog that is opened again. */
export function Event() {
  const [saved, setSaved] = useState({ from: '09:30', length: 45 * M }), [open, setOpen] = useState(false)
  return <><p data-saved>{saved.from} {saved.length / M}</p><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Edit</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Meeting</GlassDialogTitle><EventForm saved={saved} onSave={(s: any) => { setSaved(s); setOpen(false) }} /></GlassDialogContent></GlassDialog></>
}
function EventForm({ saved, onSave }: any) {
  const [from, setFrom] = useState<string | null>(saved.from), [length, setLength] = useState<number>(saved.length), [all, setAll] = useState(false)
  const to = from ? clock(mins(from) + length / M) : null
  return <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); say('sent', JSON.stringify([...new FormData(e.currentTarget)])); onSave({ from, length }) }}>
    <GlassField name="from"><GlassFieldLabel>Begins</GlassFieldLabel><GlassTimePicker value={from} onValueChange={setFrom} required /></GlassField>
    <GlassField name="to"><GlassFieldLabel>Ends</GlassFieldLabel><GlassTimePicker value={to} onValueChange={(t) => t && from && setLength(Math.max(5, mins(t) - mins(from)) * M)} /></GlassField>
    <label className="flex gap-2"><GlassSwitch checked={all} onChange={setAll} aria-label="All day" /> All day</label>
    <GlassField name="length" disabled={all}><GlassFieldLabel>Lasts</GlassFieldLabel><GlassDurationPicker value={length} onValueChange={setLength} step={5} min={5 * M} required /><GlassFieldError /></GlassField>
    <GlassButton type="submit">Save</GlassButton>
  </form>
}
const rows = (n: number, w = 'Row') => Array.from({ length: n }, (_, i) => ({ id: i, name: `${w} ${i + 1}` }))
/** A list on the page: tabs of other lengths, a filter, ticked rows with a bar, Back to Top. */
export function Feed() {
  const [tab, setTab] = useState<'all' | 'few' | 'log'>('all'), [ticked, setTicked] = useState<number[]>([]), [n, setN] = useState(60)
  const list = tab === 'few' ? rows(4, 'Few') : rows(n)
  return <><GlassNavbar className="sticky top-2 z-30"><GlassNavbarBrand href="#">Shop</GlassNavbarBrand></GlassNavbar>
    <GlassTabs aria-label="Which" value={tab} onValueChange={setTab} options={[{ value: 'all', label: 'All' }, { value: 'few', label: 'Few' }, { value: 'log', label: 'Log' }]} className="sticky top-20 z-30" />
    {tab === 'log' ? <div className="relative w-96"><GlassVirtualList aria-label="Log" items={rows(5000, 'Log')} className="h-96" estimatedSize={48}>{(r) => <GlassItem title={r.name} />}</GlassVirtualList><GlassBackToTop label="Top of the log" className="absolute" showProgress /></div>
      : <ul>{list.map((r) => <li key={r.id}><button className="block h-14 w-full text-start" onClick={() => setTicked((t) => (t.includes(r.id) ? t.filter((x) => x !== r.id) : [...t, r.id]))}>{r.name}{ticked.includes(r.id) ? ' ✓' : ''}</button></li>)}</ul>}
    {tab === 'all' && <GlassButton onClick={() => setN(n + 40)}>More</GlassButton>}
    <GlassActionBar count={ticked.length} onClear={() => setTicked([])}><GlassToolbarButton aria-label="Delete" onClick={() => { say('del', ticked.length); setTicked([]) }}>Delete</GlassToolbarButton></GlassActionBar>
    <GlassBackToTop showProgress onClick={() => say('top')} /></>
}
/** Terms in a sheet: Back to Top in it, over a page with one of its own. */
export function Terms() {
  return <><GlassSheet><GlassSheetTrigger>Terms</GlassSheetTrigger><GlassSheetContent className="h-[70dvh]"><GlassSheetTitle>Terms</GlassSheetTitle><div className="relative flex min-h-0 flex-1 flex-col"><GlassSheetBody data-body="">{rows(60, 'Term').map((r) => <p key={r.id} className="h-10">{r.name}</p>)}</GlassSheetBody><GlassBackToTop label="Top of the terms" className="absolute" /></div></GlassSheetContent></GlassSheet>
    {rows(60, 'Line').map((r) => <p key={r.id} className="h-10">{r.name}</p>)}<GlassBackToTop /></>
}
