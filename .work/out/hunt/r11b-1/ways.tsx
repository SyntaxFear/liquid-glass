import { useActionState, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
const w = window as any
const Send = () => { const { pending } = useFormStatus(); return <button type="submit" disabled={pending}>{pending ? <><GlassSpinner size="sm" label="Sending" /> Wait</> : 'Send'}</button> }
const send = async (n: number) => { w.calls = (w.calls ?? 0) + 1; await new Promise((ok) => setTimeout(ok, 900)); return n + 1 }
export function Action() { const [, act] = useActionState(send, 0); return <form action={act} className="flex w-72 flex-col gap-3 p-5"><GlassInput name="name" defaultValue="Mina" aria-label="Name" /><GlassPasswordInput name="pass" defaultValue="abcd1234" aria-label="Password" /><Send /></form> }
export function Kit() { return <GlassForm action={async () => { await send(0) }} className="w-72 p-5"><GlassInput name="name" defaultValue="Mina" aria-label="Name" /><GlassFormSubmit pendingLabel="Joining">Join</GlassFormSubmit></GlassForm> }
export function Grid() { return <div className="grid w-[640px] grid-cols-2 gap-4 p-5"><GlassField invalid><GlassFieldLabel>One</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldError>This is needed.</GlassFieldError></GlassField><GlassField><GlassFieldLabel>Two</GlassFieldLabel><GlassInput className="w-full" /></GlassField></div> }
export function Lang() { const [v, set] = useState<number | null>(1234.5); w.said = v; return <div className="flex flex-col gap-4 p-5"><GlassNumberInput aria-label="Price" step={0.5} value={v} onValueChange={set} /><GlassKnob aria-label="Bass" defaultValue={12.5} step={0.5} /><GlassProgressCircle aria-label="Done" label="" value={62} /></div> }
export function Off() { return <div className="flex gap-4 p-5"><GlassMenu><GlassMenuTrigger asChild><GlassButton disabled>One</GlassButton></GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Rename</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDropdownMenu><GlassDropdownMenuTrigger asChild><button disabled>Two</button></GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></div> }
export function Range() { return <div className="p-5"><GlassCalendar mode="range" maxDays={7} month="2027-05" onValueChange={(v: any) => { w.range = v }} /></div> }

// round 10
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassFieldset } from '@/components/liquid-glass/glass-field'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
export function OffAround() { return <div className="flex flex-col gap-4 p-5">
  <GlassMenu><GlassInputGroup disabled><GlassInputGroupInput aria-label="Weight" /><GlassMenuTrigger asChild><GlassInputGroupButton>One</GlassInputGroupButton></GlassMenuTrigger></GlassInputGroup><GlassMenuContent><GlassMenuItem>lb</GlassMenuItem></GlassMenuContent></GlassMenu>
  <GlassFieldset disabled className="flex gap-4"><GlassMenu><GlassMenuTrigger>Two</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>lb</GlassMenuItem></GlassMenuContent></GlassMenu><GlassDropdownMenu><GlassDropdownMenuTrigger>Three</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>lb</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></GlassFieldset>
  <GlassFieldset className="flex gap-4"><GlassMenu><GlassMenuTrigger>Four</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>lb</GlassMenuItem></GlassMenuContent></GlassMenu></GlassFieldset></div> }
export function Places() { return <div className="p-5"><p>Page</p><GlassSheet defaultOpen side="right"><GlassSheetContent className="mt-16"><GlassSheetTitle>Cart</GlassSheetTitle></GlassSheetContent></GlassSheet></div> }
export function Lifted() { return <div className="p-5"><p>Page</p><GlassDialog defaultOpen><GlassDialogContent className="-top-40"><GlassDialogTitle>Pay</GlassDialogTitle></GlassDialogContent></GlassDialog></div> }
export function Middle() { return <GlassField className="h-40 content-center"><GlassInput aria-label="Name" /></GlassField> }
export function Foot() { return <GlassForm className="p-5" onSubmit={() => {}}><div data-box="" className="h-40 overflow-y-auto"><div className="h-28" /><GlassField><GlassInput name="n" aria-label="Name" required /><GlassFieldError>Say your name</GlassFieldError></GlassField></div></GlassForm> }

import { GlassDialogClose, GlassDialogFooter, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
const Coach = () => <GlassSelect label="Coach" placeholder="Choose" options={[{ value: 'ana', label: 'Ana' }, { value: 'bo', label: 'Bo' }]} />
export function OverDim() { return <div className="p-5"><p>Page</p><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>New Member</GlassDialogTitle><GlassForm onSubmit={() => {}}><GlassInput aria-label="Name" /><Coach /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Add</GlassFormSubmit></GlassDialogFooter></GlassForm></GlassDialogContent></GlassDialog></div> }
export function OverSheet() { return <div className="p-5"><p>Page</p><GlassSheet defaultOpen side="right"><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><Coach /></GlassSheetContent></GlassSheet></div> }
export function FromPopover() { return <div className="p-5"><GlassPopover><GlassPopoverTrigger>More</GlassPopoverTrigger><GlassPopoverContent aria-label="More"><GlassDialog><GlassDialogTrigger>Rename</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rename it</GlassDialogTitle></GlassDialogContent></GlassDialog></GlassPopoverContent></GlassPopover></div> }
export function Boxes() { return <div className="p-5"><GlassItemGroup><GlassItem title="Two more beds" media={<input type="checkbox" aria-label="Choose" />} onClick={() => { w.row = 1 }} /></GlassItemGroup></div> }
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
export function Refused() { const [v, set] = useState(60); return <form className="flex w-80 flex-col gap-4 p-5"><Switch label="Two-step" name="s" checked onChange={() => {}} /><Checkbox label="Wed" name="c" checked={false} onChange={() => {}} /><RadioGroup label="Plan" name="r" value="free" onChange={() => {}} options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} /><RangeSlider label="Seats" name="v" value={v} onChange={(n) => set(Math.min(n, 60))} /><Switch label="Alone" name="a" checked={false} /></form> }
export function OffTabs() { return <div className="flex flex-col items-start gap-4 p-5"><GlassField disabled><GlassTabs name="t" aria-label="View" defaultValue="a" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /></GlassField><GlassField disabled><GlassToggleGroup aria-label="Style" onValueChange={() => { w.toggled = 1 }}><GlassToggleGroupItem value="bold">Bold</GlassToggleGroupItem></GlassToggleGroup></GlassField></div> }
export function Nothing() { return <div className="flex w-80 flex-col gap-4 p-5"><GlassSelect label="Coach" placeholder="Choose" options={[]} /><div data-none=""><GlassItemGroup aria-label="none">{null}</GlassItemGroup></div><div data-some=""><GlassItemGroup aria-label="some"><p className="p-4">Nobody yet</p></GlassItemGroup></div></div> }
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
export function Words() { return <div className="p-5"><GlassPhoneInput aria-label="Phone" defaultCountry="JP" onValueChange={(v: any) => { w.phone = v }} /><div dir="rtl" className="mt-4 w-80"><RangeSlider label="Light" startIcon="moon" endIcon="sun" value={40} /></div><div className="mt-4 w-72"><GlassSlideToConfirm size="xl">Desliza para detener</GlassSlideToConfirm></div><div className="mt-4 flex w-60 gap-3">{['Aufenthaltsgenehmigung', 'Staat'].map((t) => <GlassField key={t} className="min-w-0 flex-1"><GlassFieldLabel>{t}</GlassFieldLabel><GlassInput /></GlassField>)}</div></div> }

// round 11
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
const Long = () => <p>A long sentence that tells what is to come and takes more than one line of this row, as such sentences do.</p>
export function Beside() { return <div className="flex w-[420px] flex-col gap-4 p-1">
  <div className="flex items-center gap-4"><GlassInput className="w-full" aria-label="Search" /><Switch label="Notifications" /></div>
  <div className="flex items-center gap-4"><Long /><Checkbox label="Remember me" /></div>
  <div className="flex items-center gap-4"><Long /><RadioGroup label="Billing" options={[{ value: 'a', label: 'Monthly' }, { value: 'b', label: 'Yearly' }]} /></div></div> }
export function Empty() { return <div className="w-72 p-5"><Checkbox label="A" checked={null as any} /><Switch label="B" checked={null as any} /><RangeSlider label="C" value={null as any} /></div> }
export function FootLink() { return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle><GlassDialogFooter stack><GlassDialogClose>Later</GlassDialogClose><a href="#x" className="text-center text-sm underline">Learn more</a></GlassDialogFooter></GlassDialogContent></GlassDialog> }
export function Hover() { return <div className="p-5"><GlassSoftButton className="bg-red-500 hover:bg-red-600">Mine</GlassSoftButton><i className="bg-red-600" data-red="" /></div> }
export function Clock() { return <form className="flex w-96 flex-col gap-4 p-5"><GlassTimePicker name="time" aria-label="Time" defaultValue="13:30" /><GlassDatePicker name="date" aria-label="Date" withTime defaultValue="2026-10-16T13:30" /><GlassDateReel name="reel" aria-label="Reel" defaultValue="2026-10-16T13:30" /></form> }
export function Wide() { const bar = <Progress label="" aria-label="Sent" value={40} />; return <div className="flex w-[480px] flex-col gap-4 p-5"><GlassMessage name="Mei">{bar}</GlassMessage><GlassAlert tone="blue" title="Sending">{bar}</GlassAlert><GlassAccordion defaultValue={['a']}><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Sent</GlassAccordionTrigger><GlassAccordionContent>{bar}</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion></div> }
export function Behind() { return <div className="p-5"><GlassActionButton>Add to cart</GlassActionButton><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Your cart</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div> }
export function Board() { return <div className="p-5" style={{ height: 3000, paddingTop: 500 }}><GlassKanban aria-label="Board" defaultColumns={[{ value: 'a', label: 'To do' }]} defaultCards={['One', 'Two', 'Three', 'Four'].map((label) => ({ value: label, label, column: 'a' }))} onMove={() => { w.moved = 1 }} onCardsChange={() => { w.moved = 1 }} /></div> }
