import { useActionState, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { GlassFieldset, GlassField, GlassFieldError, GlassFieldLabel, GlassFieldHint, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassScrollBar } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
const w = window as any
const q = new URLSearchParams(location.search)
const cls = decodeURIComponent(q.get('at') ?? '')
// ── Fields
const F = ({ t, id, c = '', kc = 'w-full', area, err, hint }: any) => <GlassField data-id={id} invalid={!!err} className={c}><GlassFieldLabel>{t}</GlassFieldLabel>{area ? <GlassTextarea className={kc} /> : <GlassInput className={kc} />}{hint && <GlassFieldHint>Some words.</GlassFieldHint>}{err && <GlassFieldError>This is needed.</GlassFieldError>}</GlassField>
export function Fields() {
  return <div className="flex flex-col gap-6 p-5">
    <div className="flex h-80 w-[600px] gap-4"><F id="fixed-area" t="Fixed, area h-full" c="h-full" kc="h-full w-full" area /><F id="fixed-area-err" t="with error" c="h-full" kc="h-full w-full" area err /></div>
    <div className="flex w-[600px] gap-4"><div className="h-72 flex-1 bg-current/10" /><F id="stretch-area" t="Stretched, area h-full" c="flex-1" kc="h-full w-full" area /></div>
    <div className="grid h-72 w-[600px] grid-cols-2 gap-4"><F id="grid-area" t="Grid cell" kc="h-full w-full" area /><F id="grid-rows" t="own rows" c="grid-rows-[auto_1fr]" kc="h-full w-full" area /></div>
    <div className="flex h-72 w-[600px] flex-col gap-4"><F id="col-in" t="One" /><F id="col-area" t="Column flex-1" c="flex-1" kc="h-full w-full" area /></div>
    <div className="flex w-[600px] items-center gap-4"><F id="row-a" t="A" err /><F id="row-b" t="B" /></div>
    <div className="flex w-[600px] items-end gap-4"><F id="end-a" t="A" /><GlassButton data-id="end-btn">Go</GlassButton></div>
    <div className="flex w-[600px] gap-4"><F id="st-a" t="A" hint /><F id="st-b" t="B" /></div>
    <GlassFieldRow className="w-[600px]"><F id="fr-a" t="A" err /><F id="fr-b" t="B" /></GlassFieldRow>
    <div className="grid h-40 w-[600px] grid-cols-2"><F id="ce-a" t="centred" c="content-center" /><F id="be-a" t="between" c="content-between" /></div>
  </div>
}
// ── An error at the foot
const Foot = ({ n = 7 }) => { const [bad, set] = useState(false); return <>{Array.from({ length: n }, (_, i) => <GlassField key={i}><GlassFieldLabel>Field {i}</GlassFieldLabel><GlassInput className="w-full" /></GlassField>)}<GlassField invalid={bad} data-id="last"><GlassFieldLabel>Last</GlassFieldLabel><GlassInput className="w-full" onKeyDown={(e: any) => { if (e.key === 'Enter') { e.preventDefault(); set(true) } }} /><GlassFieldError data-id="err">This card has expired. Try another card.</GlassFieldError></GlassField></> }
export function InDialog() { return <div className="h-[3000px] p-5"><GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Pay</GlassDialogTitle><div className="relative flex min-h-0 flex-col"><div data-box="" className="flex min-h-0 flex-col gap-4 overflow-y-auto p-1"><Foot /></div><GlassScrollBar /></div><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog></div> }
export function InSheet() { return <div className="h-[3000px] p-5"><GlassSheet><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Pay</GlassSheetTitle><GlassSheetBody data-box=""><div className="flex flex-col gap-4 p-1"><Foot /></div></GlassSheetBody></GlassSheetContent></GlassSheet></div> }
export function Nested() { return <div className="h-[3000px] p-5"><div className="h-[500px]" /><div data-outer="" className="h-[420px] w-96 overflow-y-auto border p-3"><div className="h-40" /><div data-box="" className="flex h-80 flex-col gap-4 overflow-y-auto border p-3"><Foot n={4} /></div><div className="h-96" /></div></div> }
export function Sticky() { return <div><header className="sticky top-0 z-10 h-16 bg-neutral-300">Head</header><div className="flex w-96 flex-col gap-4 p-5"><Foot n={12} /></div><div className="h-[600px]" /><footer className="sticky bottom-0 h-14 bg-neutral-300">Foot</footer></div> }
// ── Number
export function Num() { const [v, set] = useState<number | null>(1234.5); w.set = set; w.said = v; const [l, sl] = useState<string>(); w.sl = sl; return <div className="flex flex-col gap-4 p-5"><GlassNumberInput aria-label="c" step={0.5} value={v} onValueChange={(x: any) => { w.n = (w.n ?? 0) + 1; set(x) }} /><GlassNumberInput aria-label="u" name="u" step={0.5} defaultValue={1234.5} onValueChange={(x: any) => { w.un = (w.un ?? 0) + 1; w.u = x }} /><GlassNumberInput aria-label="own" locale={l ?? 'fr'} step={0.5} defaultValue={1234.5} /><GlassNumberInput aria-label="eur" format={{ style: 'currency', currency: 'EUR' }} defaultValue={1234.5} step={0.5} /></div> }
// ── Forms
const send = async (ms = 900) => { w.calls = (w.calls ?? 0) + 1; await new Promise((ok) => setTimeout(ok, ms)) }
export function ActOk() { return <GlassForm action={async (d: FormData) => { w.data = [...d.entries()]; await send() }} className="w-72 p-5"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput name="name" defaultValue="Mina" /></GlassField><GlassFormSubmit>Join</GlassFormSubmit></GlassForm> }
export function ActFail() { const [s, act] = useActionState(async (_: any, d: FormData) => { await send(); return { error: 'Taken: ' + d.get('name'), name: d.get('name') as string } }, null as any); return <GlassForm action={act} className="w-72 p-5"><GlassField invalid={!!s?.error}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput name="name" defaultValue={s?.name ?? 'Mina'} /><GlassFieldError>{s?.error}</GlassFieldError></GlassField><GlassFormSubmit>Join</GlassFormSubmit></GlassForm> }
const Hook = () => { const { pending } = useFormStatus(); return <GlassButton type="submit" disabled={pending}>{pending ? 'Wait' : 'Send'}</GlassButton> }
export function Plain() { const [s, act] = useActionState(async () => { await send(); return 'done' }, ''); return <form action={act} className="flex w-72 flex-col gap-4 p-5"><GlassInput name="a" defaultValue="x" clearable /><GlassTextarea name="t" defaultValue="yy" /><GlassNumberInput name="n" defaultValue={3} /><GlassFormSubmit>Join</GlassFormSubmit><Hook /><output>{s}</output></form> }
export function OnSubmit() { return <GlassForm onSubmit={async () => { await send(); return { name: 'Taken.' } }} className="w-72 p-5"><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput name="name" defaultValue="Mina" /></GlassField><GlassFormSubmit>Join</GlassFormSubmit></GlassForm> }
// ── Panes: ?at=<classes>
export function Dlg() { return <div className="p-5"><GlassDialog defaultOpen><GlassDialogContent data-pane="" className={cls}><GlassDialogTitle>Title</GlassDialogTitle><div className="min-h-0 overflow-y-auto"><div className={q.has('long') || location.hash === '#long' ? 'h-[2000px]' : 'h-24'} /></div></GlassDialogContent></GlassDialog></div> }
export function DlgLong() { return <div className="p-5"><GlassDialog defaultOpen><GlassDialogContent data-pane="" className={cls}><GlassDialogTitle>Title</GlassDialogTitle><div className="min-h-0 overflow-y-auto"><div className="h-[2000px]" /></div></GlassDialogContent></GlassDialog></div> }
const Sh = ({ side }: any) => <div className="p-5"><GlassSheet side={side} defaultOpen><GlassSheetContent data-pane="" className={cls}><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><div className="h-[2000px]" /></GlassSheetBody></GlassSheetContent></GlassSheet></div>
export const ShRight = () => <Sh side="right" />
export const ShBottom = () => <Sh side="bottom" />
export const ShTop = () => <Sh side="top" />
// ── Menus
export function Menus() {
  const [off, set] = useState(false); w.off = set; const [late, sl] = useState(true); w.late = sl
  const busy = () => { set(true); setTimeout(() => set(false), 900) }
  return <div className="flex gap-6 p-5">
    <GlassMenu><GlassMenuTrigger asChild><GlassButton disabled={off}>M1</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={busy}>Save</GlassMenuItem><GlassMenuItem>Other</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDropdownMenu><GlassDropdownMenuTrigger asChild><button disabled={off}>D1</button></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={busy}>Save</GlassDropdownMenuItem><GlassDropdownMenuItem>Other</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassMenu><GlassMenuTrigger asChild><GlassButton disabled={late}>M2</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Late</GlassMenuItem></GlassMenuContent></GlassMenu>
    <GlassDropdownMenu><GlassDropdownMenuTrigger asChild><button disabled={late}>D2</button></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Late</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
    <fieldset disabled><GlassMenu><GlassMenuTrigger asChild><GlassButton>FS</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>In set</GlassMenuItem></GlassMenuContent></GlassMenu></fieldset>
  </div>
}
// ── Ranges
const say = (v: any) => { w.range = v; w.told = (w.told ?? 0) + 1 }
export function RMax() { return <div className="p-5"><GlassCalendar mode="range" maxDays={7} month="2027-05" onValueChange={say} /></div> }
export function RMin() { return <div className="p-5"><GlassCalendar mode="range" minDays={3} maxDays={7} min="2027-05-02" max="2027-05-28" month="2027-05" onValueChange={say} /></div> }
export function RTaken() { return <div className="p-5"><GlassCalendar mode="range" minDays={2} month="2027-05" unavailable={(d: string) => d === '2027-05-12'} onValueChange={say} /></div> }
export function RPick() { return <div className="p-5"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Stay</GlassDialogTitle><GlassDateRangePicker maxDays={7} defaultValue={['2027-05-03', '2027-05-05'] as any} onValueChange={say} /></GlassDialogContent></GlassDialog></div> }
export function RPickBare() { return <div className="p-5"><GlassDateRangePicker maxDays={7} defaultValue={['2027-05-03', '2027-05-05'] as any} onValueChange={say} /></div> }
// ── Lightbox
const img = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><rect width="1600" height="900" fill="#a33"/></svg>')}`
export function Box() { return <div className="p-5"><GlassLightbox label="V"><GlassLightboxImage src={img} alt="Boat" video={<video controls muted loop autoPlay data-v="" />} className="aspect-video w-72" /></GlassLightbox></div> }

// scanned: -top-40 -translate-1/2 ShBottom ShRight ShTop bottom-0 bottom-auto bottom-auto! h-[90dvh] h-dvh inset-4 inset-x-0 left-1/2 m-0 max-h-none max-sm:mb-0 max-w-none mb-0 mb-2 mr-0 mt-0 mt-10 mt-16 mt-4 my-0 my-6 right-auto rounded-none sm:bottom-auto sm:top-20 top-1/2 top-10 top-[10vh]! top-auto w-full content-end content-stretch place-content-center
export function BusySet() { const [b, set] = useState(false); const [n, sn] = useState(0); return <fieldset disabled={b} className="flex gap-4 p-5" onClickCapture={() => { w.clicks = (w.clicks ?? 0) + 1 }}><GlassMenu><GlassMenuTrigger>Plain</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => sn(n + 1)}>A1</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDropdownMenu><GlassDropdownMenuTrigger>Drop</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>A2</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu><GlassSelect label="City" options={[{ value: 'a', label: 'Batumi' }]} /><GlassDateRangePicker /><output>{n}</output><i ref={() => { w.setB = set }} /></fieldset> }
export function Busy2() { const [off, set] = useState(false); return <div className="p-5"><GlassMenu><GlassMenuTrigger asChild><GlassButton disabled={off}>B1</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => { set(true); setTimeout(() => set(false), 900) }}>Save</GlassMenuItem></GlassMenuContent></GlassMenu></div> }
const Stat = () => { const { pending } = useFormStatus(); return <button type="submit" data-pending={pending || undefined} aria-disabled={pending} onClick={(e) => pending && e.preventDefault()}>{pending ? 'Wait' : 'Send'}</button> }
const Native = () => { const [v, s] = useState('Mina'); const [f, sf] = useState(false); return <input name="name" value={v} onFocus={() => sf(true)} data-f={f || undefined} onChange={(e) => s(e.target.value)} /> }
const act1 = async () => { await send(2500) }
export function PNative() { return <form action={act1} className="p-5"><Native /><Stat /></form> }
export function PNativeInline() { return <form action={async () => { await send(2500) }} className="p-5"><Native /><Stat /></form> }
export function PInput() { return <form action={act1} className="p-5"><GlassInput name="name" defaultValue="Mina" /><Stat /></form> }
export function PField() { return <form action={act1} className="p-5"><GlassField name="name"><GlassFieldLabel>N</GlassFieldLabel><GlassInput name="name" defaultValue="Mina" /></GlassField><Stat /></form> }
export function PKit() { return <GlassForm action={act1} className="p-5"><GlassField name="name"><GlassFieldLabel>N</GlassFieldLabel><GlassInput name="name" defaultValue="Mina" /></GlassField><Stat /></GlassForm> }
export function PKitBare() { return <GlassForm action={act1} className="p-5"><GlassInput name="name" defaultValue="Mina" /><Stat /></GlassForm> }
const Set = ({ C }: any) => { const [b, set] = useState(false); w.setB = set; return <C disabled={b} className="flex flex-wrap gap-4 p-5"><GlassSelect label="City" options={[{ value: 'a', label: 'Batumi' }]} /><GlassDateRangePicker /><GlassMenu><GlassMenuTrigger>Plain</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>A1</GlassMenuItem></GlassMenuContent></GlassMenu><GlassMenu><GlassMenuTrigger asChild><GlassButton>Kid</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>A3</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDropdownMenu><GlassDropdownMenuTrigger>Drop</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>A2</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></C> }
export const SetNative = () => <Set C="fieldset" />
export const SetKit = () => <Set C={GlassFieldset} />
const Unit = () => <GlassDropdownMenu><GlassDropdownMenuTrigger asChild><GlassInputGroupButton aria-label="Unit">kg</GlassInputGroupButton></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => { w.unit = 'lb' }}>lb</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
const Weight = (o: any) => <GlassInputGroup {...o} className="w-60"><GlassInputGroupInput aria-label="Weight" defaultValue="12" /><Unit /></GlassInputGroup>
const Split = () => <GlassSplitButton aria-label="Save" actions={[{ value: 'a', label: 'Save' }, { value: 'b', label: 'Save a copy' }]} onAction={() => { w.unit = 'saved' }} menuLabel="More" />
export function OffGroup() { return <div className="p-5"><Weight disabled /></div> }
export function OffField() { return <div className="p-5"><GlassField disabled><GlassFieldLabel>Weight</GlassFieldLabel><Weight /></GlassField></div> }
export function OffSet() { return <GlassFieldset disabled className="p-5"><GlassField><GlassFieldLabel>Weight</GlassFieldLabel><Weight /></GlassField><Split /></GlassFieldset> }
export function OffNative() { return <fieldset disabled className="flex flex-col gap-4 p-5"><Weight /><Split /><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu></fieldset> }
export function OnAll() { return <fieldset className="flex flex-col gap-4 p-5"><Weight /><Split /><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>One</GlassMenuItem></GlassMenuContent></GlassMenu></fieldset> }
export function OffDoc() { const [u, s] = useState('kg'); return <div className="p-5"><GlassDropdownMenu><GlassInputGroup disabled={!q.has('at')} className="w-60"><GlassInputGroupInput aria-label="Weight" defaultValue="12" /><GlassDropdownMenuTrigger asChild><GlassInputGroupButton aria-label="Unit">{u}</GlassInputGroupButton></GlassDropdownMenuTrigger></GlassInputGroup><GlassDropdownMenuContent align="end"><GlassDropdownMenuItem onSelect={() => { s('lb'); w.unit = 'lb' }}>lb</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></div> }
