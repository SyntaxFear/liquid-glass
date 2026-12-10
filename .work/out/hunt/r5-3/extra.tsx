import { useState, forwardRef } from 'react'
import { all, opts } from './parts'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit, GlassFormReset, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSurfaceProvider } from '@/components/liquid-glass/glass-surface'
import * as Di from '@/components/liquid-glass/glass-dialog'
import * as Sh from '@/components/liquid-glass/glass-sheet'
import * as Po from '@/components/liquid-glass/glass-popover'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const w: any = typeof window === 'undefined' ? { location: { search: '' } } : window
let q = new URLSearchParams(w.location.search)
const say = (k: string, v: any) => void (w.log ??= []).push(k + ':' + JSON.stringify(v))
const names = ['Albania', 'Brazil', 'Canada', 'Denmark', 'Egypt', 'France', 'Georgia', 'Germany', 'Hungary', 'India', 'Japan', 'Kenya', 'Niger', 'Nigeria', 'Türkiye']
const lands = names.map((l) => ({ value: l.toLowerCase(), label: l }))
const layers = [{ value: 'apps', label: 'Apps', items: lands }, { value: 'files', label: 'Files', items: opts }] as any
let loc = q.get('locale') ?? undefined
const num = (k: string) => (q.get(k) ? +q.get(k)! : undefined)
let size = (q.get('size') ?? undefined) as any
// ── dates at every width
const Widths = () => { const kinds: any = {
  datetime: (p: any) => <GlassDatePicker aria-label="x" withTime locale={loc} size={size} defaultValue="2026-10-16T21:30" {...p} />,
  range: (p: any) => <GlassDateRangePicker aria-label="x" locale={loc} size={size} defaultValue={['2026-10-16', '2026-12-28']} {...p} />,
  date: (p: any) => <GlassDatePicker aria-label="x" locale={loc} size={size} defaultValue="2026-10-16" {...p} />,
  time: (p: any) => <GlassTimePicker aria-label="x" withSeconds locale={loc} size={size} defaultValue="21:30:15" {...p} />,
}
  return <div className="flex w-full flex-wrap items-start gap-4">{Object.entries(kinds).map(([k, f]: any) => [180, 200, 220, 240, 260, 288, 320].map((x) => <div key={k + x} data-k={k} data-w={x} style={{ width: x }}>{f({ className: 'w-full' })}</div>))}</div> }
const One = ({ k }: any) => { const [v, set] = useState<any>(q.get('v') ?? null); const c = q.has('ctl') ? { value: v } : { defaultValue: v }
  const p: any = { 'aria-label': 'x', locale: loc, ...c, onValueChange: (x: any) => { set(x); say('v', x) }, min: q.get('min') ?? undefined, max: q.get('max') ?? undefined, hourCycle: num('hc') }
  return <div style={{ width: num('w') ?? 320 }}>{k === 'reel' ? <form><GlassDateReel name="r" intro={false} mode={(q.get('mode') ?? 'datetime') as any} minuteStep={num('step') as any} {...p} /></form> : k === 'time' ? <GlassTimePicker withSeconds={q.has('sec')} {...p} /> : k === 'range' ? <GlassDateRangePicker className="w-full" {...p} /> : <GlassDatePicker withTime className="w-full" {...p} />}</div> }
// ── every field in one glass, max widths
const FIELDS = ['input', 'textarea', 'group', 'native', 'select', 'combobox', 'multi', 'tags', 'password', 'phone', 'number', 'numberstack', 'otp', 'date', 'datetime', 'range', 'time', 'rich', 'sign', 'file', 'search']
const Liquid = () => { const a = all('w-full', !q.has('empty')); const s = (q.get('surface') ?? 'liquid') as any
  return <GlassSurfaceProvider surface={s}><div className="grid w-full grid-cols-3 gap-5">{(q.get('only')?.split(',') ?? FIELDS).map((k) => <div key={k} data-h={k}><small>{k}</small>{a[k]}</div>)}</div></GlassSurfaceProvider> }
const Max = () => { const c = q.get('c') ?? 'max-w-40', way = q.get('way') ?? 'block'; const a = all(c)
  return <div className="flex w-full flex-col gap-4">{[...FIELDS, 'nativesoft', 'color', 'listbox', 'reel'].map((k) => <div key={k} data-h={k} className={way === 'row' ? 'flex w-full items-center gap-2' : way === 'narrow' ? 'w-32' : way === 'grid' ? 'grid w-full grid-cols-2' : 'w-full'}>{a[k]}{way === 'row' && <GlassButton size="sm">Go</GlassButton>}</div>)}</div> }
// ── search in a colour
const Tint = () => { const bg = q.get('bg') ?? 'bg-rose-600'; return <div className="flex h-[30rem] w-full items-center justify-center"><GlassSearch label="Search" placeholder="Search" layers={layers} limit={4} layersAfter={300} material="tinted" className={`${bg} ${q.get('ink') ?? 'text-white'} w-full max-w-md`} onAction={(i) => say('act', i.value)} /></div> }
// ── chips
const Chips = () => { const [m, setM] = useState<string[]>(['albania', 'brazil', 'canada', 'denmark']); const [t, setT] = useState(['one', 'two', 'three', 'four']); const [f, setF] = useState<any[]>([{ field: 'name', operator: 'contains', value: 'nino' }, { field: 'at', operator: 'after', value: '2026-10-10' }, { field: 'n', operator: 'is', value: 4 }])
  const W = q.get('box') ?? '360px'
  return <div className="flex flex-col gap-6" style={{ width: W }}>
    <GlassMultiSelect data-h="multi" aria-label="m" options={lands} value={m} onValueChange={(v: any) => { setM(v); say('m', v) }} className={q.get('c') ?? 'w-full'} placeholder="Any" />
    <GlassTagsInput data-h="tags" aria-label="t" value={t} onValueChange={(v: any) => { setT(v); say('t', v) }} className={q.get('c') ?? 'w-full'} placeholder="Add" />
    <div data-h="filters"><GlassFilters value={f} onValueChange={(v: any) => { setF(v); say('f', v.length) }} fields={[{ id: 'name', label: 'Customer' }, { id: 'at', label: 'Placed', type: 'date' }, { id: 'n', label: 'Total', type: 'number' }] as any} /></div>
    <p data-h="under">under</p><button id="rm" onClick={() => { setM((x) => x.slice(1)); setT((x) => x.slice(1)); setF((x) => x.slice(1)) }}>rm</button><button id="none" onClick={() => { setM([]); setT([]); setF([]) }}>none</button></div> }
// ── forms in panes
const F = ({ n, children }: any) => <GlassField name={n} data-h={n}><GlassFieldLabel>{n}</GlassFieldLabel>{children}<GlassFieldError>Fix this one.</GlassFieldError></GlassField>
const Few = ({ long }: any) => <><F n="title"><GlassInput required className="w-full" /></F>{long && <><F n="land"><GlassCombobox options={lands} className="w-full" /></F><F n="tags"><GlassTagsInput className="w-full" /></F><F n="many"><GlassMultiSelect options={lands} className="w-full" /></F><F n="kind"><GlassSelect label="kind" options={lands} className="w-full" /></F><F n="when"><GlassDatePicker withTime className="w-full" /></F><F n="stay"><GlassDateRangePicker className="w-full" /></F><F n="tel"><GlassPhoneInput className="w-full" /></F></>}<F n="at"><GlassTimePicker className="w-full" /></F></>
const Pane = () => { const kind = q.get('kind') ?? 'sheet', form = q.get('form') ?? 'glass', long = q.has('long'), ctl = !q.has('unctl')
  const [open, setOpen] = useState(false)
  const Close: any = { sheet: Sh.GlassSheetClose, dialog: Di.GlassDialogClose, alert: Di.GlassDialogClose, popover: Po.GlassPopoverClose, window: Di.GlassDialogClose }[kind]
  const out = kind === 'window' ? null : <Close onClick={() => say('cancel', 1)}>Cancel</Close>
  const save = kind === 'window' ? <GlassFormSubmit>Save</GlassFormSubmit> : <Close type="submit" variant="solid" value="saved" name="how" disabled={q.has('off')} onClick={() => say('click', 1)}>Save</Close>
  const foot = kind === 'popover' || kind === 'window' ? <div className="flex justify-end gap-2">{out}{save}</div> : kind === 'sheet' ? <Sh.GlassSheetFooter>{out}{save}</Sh.GlassSheetFooter> : <Di.GlassDialogFooter>{out}{save}</Di.GlassDialogFooter>
  const shut = () => ctl && setOpen(false)
  const Body: any = kind === 'sheet' && long ? Sh.GlassSheetBody : 'div'
  const inner = <Body className="flex flex-col gap-5"><Few long={long} /></Body>
  const fd = (e: any) => { const s = JSON.stringify([...new FormData(e.currentTarget, e.nativeEvent.submitter)]); say('sent', s) }
  const body = form === 'glass' ? <GlassForm onSubmit={async (x) => { say('sent', x); await new Promise((r) => setTimeout(r, 300)); if (w.answer) return w.answer; shut() }}>{inner}{foot}</GlassForm>
    : form === 'dialog' ? <form method="dialog" className="flex flex-col gap-4" onSubmit={fd}>{inner}{foot}</form>
    : form === 'outside' ? <><form id="far" className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); fd(e); shut() }}>{inner}</form><div className="flex gap-2">{out}<Close type="submit" form="far" variant="solid">Save</Close></div></>
    : <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); fd(e); shut() }}>{inner}{foot}</form>
  const o: any = { ...(ctl ? { open } : {}), onOpenChange: (x: boolean, d: any) => { say('open', [x, d?.reason, d?.returnValue]); setOpen(x) } }
  const page = <p>page</p>
  if (kind === 'sheet') return <><Sh.GlassSheet {...o} side={(q.get('side') ?? undefined) as any}><Sh.GlassSheetTrigger>Open</Sh.GlassSheetTrigger><Sh.GlassSheetContent><Sh.GlassSheetTitle>New</Sh.GlassSheetTitle>{body}</Sh.GlassSheetContent></Sh.GlassSheet>{page}</>
  if (kind === 'popover') return <><Po.GlassPopover {...o}><Po.GlassPopoverTrigger>Open</Po.GlassPopoverTrigger><Po.GlassPopoverContent className="w-80"><Po.GlassPopoverTitle>New</Po.GlassPopoverTitle>{body}</Po.GlassPopoverContent></Po.GlassPopover>{page}</>
  if (kind === 'window') return <><GlassButton onClick={() => setOpen(true)}>Open</GlassButton><GlassFloatingWindow title="New" open={open} onOpenChange={(x) => { say('open', x); setOpen(x) }}>{body}</GlassFloatingWindow>{page}</>
  return <><Di.GlassDialog {...o} alert={kind === 'alert' || undefined}><Di.GlassDialogTrigger>Open</Di.GlassDialogTrigger><Di.GlassDialogContent><Di.GlassDialogTitle>New</Di.GlassDialogTitle>{body}</Di.GlassDialogContent></Di.GlassDialog>{page}</> }
// ── buttons on links
const Link = forwardRef<HTMLAnchorElement, any>(({ to, disabled, ...p }, ref) => <a ref={ref} href={to} {...p} />)
const Links = () => { const [off, setOff] = useState(q.has('off')); const say2 = (k: string) => () => say(k, 1)
  return <div className="flex flex-col gap-4"><button id="turn" onClick={() => setOff(!off)}>turn</button>
    <GlassInputGroup data-h="a"><GlassInputGroupInput aria-label="i" /><GlassInputGroupButton asChild disabled={off}><a href="#one" onClick={say2('one')}>One</a></GlassInputGroupButton></GlassInputGroup>
    <GlassInputGroup data-h="b"><GlassInputGroupInput aria-label="i" /><GlassInputGroupButton asChild disabled={off}><Link to="#two" onClick={say2('two')}>Two</Link></GlassInputGroupButton></GlassInputGroup>
    <GlassInputGroup data-h="c" disabled={off}><GlassInputGroupInput aria-label="i" /><GlassInputGroupButton asChild><a href="#three" onClick={say2('three')}>Three</a></GlassInputGroupButton></GlassInputGroup>
    <GlassInputGroup data-h="d"><GlassInputGroupInput aria-label="i" /><GlassInputGroupButton asChild disabled={off}><button type="button" onClick={say2('four')}>Four</button></GlassInputGroupButton></GlassInputGroup>
    <div data-h="e"><GlassSoftButton asChild disabled={off}><a href="#five" onClick={say2('five')}>Five</a></GlassSoftButton></div><div data-h="f"><GlassButton asChild disabled={off}><a href="#six" onClick={say2('six')}>Six</a></GlassButton></div></div> }
// ── a whole form
const Whole = () => <GlassForm className="w-full max-w-md" summary="Check these" onSubmit={async (x) => { say('sent', x); await new Promise((r) => setTimeout(r, 300)); return w.answer }}>
  <F n="name"><GlassInput required className="w-full" /></F><F n="land"><GlassCombobox required options={lands} className="w-full" /></F><F n="many"><GlassMultiSelect required options={lands} className="w-full" /></F><F n="tags"><GlassTagsInput required className="w-full" /></F>
  <F n="kind"><GlassSelect label="kind" options={lands} className="w-full" /></F><F n="sort"><GlassNativeSelect required options={lands} placeholder="Choose" className="w-full" /></F>
  <F n="when"><GlassDatePicker withTime required locale={loc} className="w-full" /></F><F n="stay"><GlassDateRangePicker required locale={loc} className="w-full" /></F><F n="at"><GlassTimePicker required withSeconds locale={loc} className="w-full" /></F>
  <F n="reel"><GlassDateReel mode="time" minuteStep={5} hourCycle={12} defaultValue="09:05" name="reel" /></F><F n="count"><GlassNumberInput required min={1} className="w-full" /></F><F n="tel"><GlassPhoneInput required className="w-full" /></F><F n="note"><GlassTextarea className="w-full" /></F>
  <Checkbox name="ok" required label="I agree" /><Switch name="mail" label="Mail" />
  <div className="flex items-center gap-3"><GlassFormMessage sent="Done." /><GlassFormReset className="ms-auto">Reset</GlassFormReset><GlassFormSubmit>Send</GlassFormSubmit></div></GlassForm>
const S: any = { widths: Widths, reel: () => <One k="reel" />, time: () => <One k="time" />, range: () => <One k="range" />, dt: () => <One k="dt" />, liquid: Liquid, max: Max, tint: Tint, chips: Chips, pane: Pane, links: Links, whole: Whole }
// one page for many scenes: window.go('time&sec&hc=12')
const Host = () => { const [n, set] = useState(0); w.go = (d: string) => { q = new URLSearchParams('d=' + d); loc = q.get('locale') ?? undefined; size = q.get('size') ?? undefined; w.log = []; w.answer = undefined; set((x) => x + 1) }; const D = n ? S[q.get('d')!] : null; return D ? <D key={n} /> : <i>none</i> }
export default { ...S, host: Host } as any
