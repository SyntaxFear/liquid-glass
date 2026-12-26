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

// round 11, second half
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassCarousel, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
const opts = ['a', 'b', 'c'].map((value) => ({ value, label: value.toUpperCase() }))
export function Shell() { const what: any = { action: <GlassActionButton>Pay</GlassActionButton>, slider: <RangeSlider label="Volume" />, copy: <GlassCopyButton value="x" />, combobox: <GlassCombobox aria-label="City" name="c" options={opts} />, phone: <GlassPhoneInput aria-label="Phone" name="p" /> }; return <div className="flex h-dvh flex-col"><header className="h-12">App</header><main className="min-h-0 flex-1 overflow-y-auto"><div className="h-[2000px]" />{what[new URLSearchParams(location.search).get('at')!]}</main></div> }
export function Answer() { return <div className="w-[900px] p-5"><GlassMessage name="Mei"><p>Here are the prices of all three rooms for the week that you asked about, with breakfast and the boat to the island.</p><Progress label="" aria-label="Sent" value={40} /></GlassMessage></div> }
export function Tipped() { return <div className="p-10"><GlassTooltip><GlassTooltipTrigger asChild><GlassActionButton onAction={() => { w.ran = (w.ran ?? 0) + 1 }}>Pay</GlassActionButton></GlassTooltipTrigger><GlassTooltipContent>At once</GlassTooltipContent></GlassTooltip></div> }
export function LongWords() { return <div className="flex w-[140px] flex-col gap-3">{[<Switch key="s" label="Benachrichtigungen" />, <Checkbox key="c" label="Benachrichtigungen" />, <RadioGroup key="r" label={null} options={[{ value: 'a', label: 'Benachrichtigungen' }]} />]}</div> }
export function Nav() { return <div className="p-10"><GlassNavigationMenu aria-label="Site">{['Trips', 'Rooms', 'About'].map((t) => <GlassNavigationMenuItem key={t} value={t}><GlassNavigationMenuTrigger>{t}</GlassNavigationMenuTrigger><GlassNavigationMenuContent><a href="#x">{t} one</a><a href="#y">{t} two</a></GlassNavigationMenuContent></GlassNavigationMenuItem>)}</GlassNavigationMenu></div> }
export function Dragged() { return <div>Page<GlassSheet defaultOpen side="right"><GlassSheetContent><GlassSheetTitle>Filter</GlassSheetTitle><RangeSlider label="Price" value={40} /><GlassSignaturePad aria-label="Sign" /></GlassSheetContent></GlassSheet></div> }
export function Turned() { const [page, set] = useState(4); w.page = page; return <GlassCarousel aria-label="Photos" slideSize="100cqw" page={page} onPageChange={set} className="w-full"><GlassCarouselSlides>{Array.from({ length: 9 }, (_, i) => <GlassCarouselItem key={i}><div className="h-60 bg-red-200">{i + 1}</div></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel> }
export function Bound() { const [v, set] = useState(false); return <div className="w-80 p-5"><button onClick={() => set(true)}>change</button><GlassAttachmentGroup aria-label="Files" lightbox={!v}>{['one.pdf', 'two.pdf', 'three.pdf'].map((n) => <GlassAttachment key={n} file={{ name: n, type: 'application/pdf' } as any} onRemove={() => {}} />)}</GlassAttachmentGroup><GlassTable aria-label="Wide" variant={v ? 'bare' : 'panel'}><GlassTableBody><GlassTableRow><GlassTableCell><div className="w-[900px]">Wide</div></GlassTableCell></GlassTableRow></GlassTableBody></GlassTable></div> }
export function Edited() { return <div>Page<GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Note</GlassDialogTitle><GlassRichTextEditor aria-label="Note" defaultValue="<p>Hello</p>" /></GlassDialogContent></GlassDialog></div> }
export function Pages() { return <div className="w-[620px] p-5"><GlassItemGroup><GlassItem title="Results" actions={<GlassPagination pages={9} />} /></GlassItemGroup></div> }
export function OverPen() { return <div className="p-40"><GlassDropdownMenu over="center"><GlassDropdownMenuTrigger>Edit</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{['Rename', 'Duplicate', 'Share', 'Archive', 'Delete'].map((t) => <GlassDropdownMenuItem key={t} onSelect={() => { w.did = t }}>{t}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu></div> }
export function Washes() { return <div className="flex flex-col gap-4 p-5" style={{ background: '#111' }}><div className="p-4" style={{ background: 'rgba(255,255,255,.06)' }}><GlassButton>Faint</GlassButton></div><div className="p-4" style={{ background: 'rgba(255,255,255,.95)' }}><GlassButton>Solid</GlassButton></div></div> }

// round 12
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox as Pick } from '@/components/liquid-glass/glass-combobox'
export function Scrim() { return <section style={{ background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='%23123'/%3E%3C/svg%3E")` }}>{['.3', '.4', '.5'].map((a) => <div key={a} className="p-4" style={{ background: `rgb(0 0 0 / ${a})` }}><GlassButton>Book</GlassButton></div>)}</section> }
export function Must() { return <div><button onClick={() => { toast('Update ready', { id: 'n', duration: Infinity, dismissible: false, action: { label: 'Restart' } } as any); toast('Saved', { id: 's', duration: Infinity }) }}>say</button><GlassToaster /></div> }
export function Live() { return <div className="flex flex-col gap-4"><div style={{ width: 900 }}><GlassVideoPlayer label="Wide" speeds={[]} src="" className="max-w-none" /></div><div style={{ width: 400 }}><GlassVideoPlayer label="Small" speeds={[]} src="" className="max-w-none" /></div></div> }
const PEOPLE = [{ value: 'a', label: 'Ann' }, { value: 'b', label: 'Ben' }]
export function Taken() { const [on, set] = useState(true); return <form id="fm" className="flex w-80 flex-col gap-4"><button type="button" onClick={() => set(false)}>away</button><Pick name="one" aria-label="One" options={PEOPLE} value={on ? 'b' : undefined} /><GlassMultiSelect name="many" aria-label="Many" options={PEOPLE} value={on ? ['b'] : undefined} /><GlassColorPicker name="color" label="Color" value={on ? '#ff0000' : undefined} /></form> }

// round 13
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassNavbar, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassFloatingWindow } from "@/components/liquid-glass/glass-floating-window"
export function Swiped() { const [page, set] = useState(1); w.page = page; return <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Photos</GlassDialogTitle><div data-row=""><GlassCarousel aria-label="Photos" className="w-full" onPageChange={set}><GlassCarouselSlides>{['A', 'B', 'C', 'D'].map((x) => <GlassCarouselItem key={x}><div className="h-40 bg-red-200">{x}</div></GlassCarouselItem>)}</GlassCarouselSlides></GlassCarousel></div></GlassDialogContent></GlassDialog> }
export function Optional() { const [date, setDate] = useState<string | undefined>('2027-05-12'), [who, setWho] = useState<string | undefined>('b'), [stars, setStars] = useState<number | undefined>(4)
  return <form className="flex w-80 flex-col gap-4 p-5"><GlassDatePicker aria-label="Day" name="day" value={date} onValueChange={(v) => setDate(v ?? undefined)} /><Pick aria-label="Who" name="who" options={PEOPLE} value={who} onValueChange={(v) => setWho(v ?? undefined)} /><GlassRating aria-label="Stars" name="stars" value={stars} onValueChange={(v) => setStars(v ?? undefined)} /></form> }
export function Left() { const [on, set] = useState(true); return <div><GlassNavbar><GlassNavbarBrand>Kit</GlassNavbarBrand></GlassNavbar><main id="main">{on && <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Go</GlassDialogTitle><GlassDialogFooter><GlassDialogClose onClick={() => set(false)}>leave</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>}</main></div> }
const named = (all: string[]) => all.map((value) => ({ value, label: value }))
export function Names() { return <div className="flex flex-col items-start gap-4 p-4">{(['sm', 'md'] as const).map((size) => <GlassTabs key={size} size={size} aria-label={size} value="Overview" onValueChange={() => {}} options={named(['Overview', 'Invoices', 'Members', 'Notifications'])} />)}<GlassTabs aria-label="wide" className="w-full" value="a" onValueChange={() => {}} options={named(['a', 'Notifications'])} /></div> }
export function Pile() { return <div><button onClick={() => { toast('Update ready', { id: 'n', duration: Infinity, dismissible: false } as any); toast('Saved', { id: 's', duration: Infinity }); toast('Sent', { id: 't', duration: Infinity }) }}>say</button><button onClick={() => toast('Nachricht wurde gelöscht', { id: 'x', duration: Infinity, action: { label: 'Rückgängig machen', onClick: () => {} } } as any)}>long</button><GlassToaster /></div> }
export function LongFoot() { return <GlassDialog defaultOpen><GlassDialogContent alert><GlassDialogTitle>Konto löschen?</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Abbrechen</GlassDialogClose><GlassDialogClose variant="destructive">Benutzerkonto und alle Daten endgültig löschen</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog> }
export function Pill() { return <div>Page<GlassFloatingWindow title="Call with Mei">Hello</GlassFloatingWindow></div> }
export function Linked() { return <div className="p-5"><GlassRichTextEditor aria-label="Note" defaultValue="<p>Hello</p>" /><button>after</button></div> }

// round 14
import { GlassToast, GlassToastAction, GlassToastDescription, GlassToastTitle } from '@/components/liquid-glass/glass-toast'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
export function FootSlide() { return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Delete</GlassDialogTitle><GlassDialogFooter><GlassSlideToConfirm data-a="" onConfirm={() => {}}>Slide to delete</GlassSlideToConfirm></GlassDialogFooter></GlassDialogContent></GlassDialog> }
export function TwoAnswers() { return <div><button onClick={() => toast('Your session ends soon', { id: 'x', duration: Infinity, action: { label: 'Sign in', onClick: () => {} }, cancel: { label: 'Not now' } } as any)}>say</button><button onClick={() => toast('Own', { id: 'y', duration: Infinity, action: { label: 'Open', onClick: () => {} } } as any)}>own</button><GlassToaster>{(t: any) => t.id === 'y' ? <GlassToast><div><GlassToastTitle>A message of our own that is longer than the row</GlassToastTitle><GlassToastDescription>And it has more to say</GlassToastDescription></div><GlassToastAction /></GlassToast> : <GlassToast />}</GlassToaster></div> }
export function TwoSay() { return <div><button onClick={() => toast('Your session ends soon', { type: 'warning', description: 'You will be signed out in two minutes', id: 'x', duration: Infinity, action: { label: 'Sign in', onClick: () => {} }, cancel: { label: 'Not now' } } as any)}>say</button><GlassToaster /></div> }
export function Dotted() { return <div className="p-5"><GlassTabs aria-label="d" value="b" onValueChange={() => {}} options={[{ value: 'a', label: <span className="relative">Inbox<span data-dot="" className="absolute -top-1 -right-2 size-2 rounded-full bg-red-600" /></span> }, { value: 'b', label: 'Sent' }]} /><GlassTabs aria-label="m" className="max-w-60" value="b" onValueChange={() => {}} options={named(['Overview', 'Invoices', 'Members', 'Notifications'])} /></div> }
export function Birthday() { return <form className="w-96 p-5"><GlassDateReel aria-label="Birthday" name="birth" mode="date" max="2008-12-24" /><GlassDateReel aria-label="Season" name="season" mode="date" min="2097-04-01" /></form> }
export function Counted() { const n = 4; return <div className="flex flex-col items-start gap-4 p-5"><GlassPopover><GlassPopoverTrigger data-c="one">{'4 guests'}</GlassPopoverTrigger></GlassPopover><GlassPopover><GlassPopoverTrigger data-c="two">{n} guests</GlassPopoverTrigger></GlassPopover><GlassNavbar><GlassNavbarBrand href="#">{n} guests</GlassNavbarBrand></GlassNavbar></div> }
export function AllDay() { const [all, set] = useState(true); return <div className="flex w-96 flex-col gap-4 p-5"><Switch label="All day" checked={all} onChange={set} /><GlassDatePicker aria-label="Start" withTime={!all} defaultValue="2027-05-12" /><GlassTimePicker aria-label="At" withSeconds={!all} defaultValue="09:30" /></div> }
export function Naught() { return <dl><GlassStat label="Change" value={-0.004} format={{ style: 'currency', currency: 'EUR' }} locale="en" /></dl> }

// round 15
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
export function Three() { return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Save?</GlassDialogTitle><GlassDialogFooter stack={false}><GlassDialogClose>No</GlassDialogClose><GlassDialogClose>Maybe</GlassDialogClose><GlassDialogClose>Yes</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog> }
export function Locked() { const [ev, set] = useState<any[]>([{ value: 'l', label: 'Locked', start: '2027-05-13T09:00', end: '2027-05-13T10:00', locked: true }]); return <div className="w-[900px] p-5"><GlassEventCalendar aria-label="Week" defaultDate="2027-05-13" events={ev} onEventsChange={set} onCreate={() => { w.made = 1; return undefined as any }} /></div> }
export function InPopover() { return <div className="p-5"><GlassPopover><GlassPopoverTrigger>Pick</GlassPopoverTrigger><GlassPopoverContent aria-label="Pick"><GlassCalendar aria-label="Day" variant="plain" /></GlassPopoverContent></GlassPopover></div> }
export function TwoParts() { return <div className="w-[300px] p-2"><GlassAccordion variant="tiles"><GlassAccordionItem value="a"><GlassAccordionTrigger><span data-n="">Billing</span><span className="text-sm opacity-60">Your plan, your cards and every invoice</span></GlassAccordionTrigger><GlassAccordionContent>One</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger><span data-long="">Donaudampfschifffahrtsgesellschaftskapitänsmützenabzeichen</span></GlassAccordionTrigger><GlassAccordionContent>Two</GlassAccordionContent></GlassAccordionItem></GlassAccordion></div> }
export function DayOnly() { const [all, set] = useState(false); return <form className="w-96 p-5"><Switch label="All day" checked={all} onChange={set} /><GlassDateReel aria-label="Start" name="start" mode={all ? 'date' : 'datetime'} defaultValue="2027-03-04T09:30" /></form> }
export function Reacted() { return <div className="w-96 p-5"><button>before</button><GlassMessageScroller aria-label="Chat" className="h-80">{Array.from({ length: 30 }, (_, i) => <GlassMessage key={i} name="Mei" reactions={i === 24 ? [{ emoji: '👍', count: 2 }] as any : undefined} onReact={() => {}}>Message {i}, a line of words</GlassMessage>)}</GlassMessageScroller></div> }

// round 16
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
export function Slash() { return <div className="w-[500px] p-5"><GlassPromptInput aria-label="Ask" onSend={() => {}} commands={[{ value: 'clear', label: 'clear', onSelect: () => { w.ran = (w.ran ?? 0) + 1 } }] as any} /></div> }
export function Written() { return <form className="w-[500px] p-5" onSubmit={(e) => { e.preventDefault(); w.sent = 1 }}><GlassRichTextEditor aria-label="Note" name="note" required /><button>send</button></form> }
import { useEffect } from 'react'
export function Growing() { const [n, set] = useState(5); useEffect(() => { w.grow = () => set((x) => x + 1) }, []); return <div className="w-96 p-5"><GlassMessageScroller aria-label="Chat" className="h-60"><GlassMessage from="me">Tell me all</GlassMessage><GlassMessage name="Mei">{Array.from({ length: n * 4 }, (_, i) => <p key={i}>A line of a long answer {i}</p>)}</GlassMessage></GlassMessageScroller><input aria-label="Write" /></div> }

// round 17
import { GlassSoftButton as Soft17 } from '@/components/liquid-glass/glass-soft-button'
import * as M17 from '@/components/liquid-glass/glass-menu'
import * as D17 from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassDateReel as Reel17 } from '@/components/liquid-glass/glass-date-reel'
export function OwnMenu() {
  const at = new URLSearchParams(location.search).get('at') ?? ''
  return <div dir={/rtl/.test(at) ? 'rtl' : undefined} className="grid min-h-dvh grid-cols-3 place-items-center bg-white dark:bg-neutral-950">
    <M17.GlassMenu><M17.GlassMenuTrigger asChild><Soft17 id="m">More</Soft17></M17.GlassMenuTrigger><M17.GlassMenuContent side={/top/.test(at) ? 'top' : 'bottom'} align="end"><M17.GlassMenuItem>Edit</M17.GlassMenuItem><M17.GlassMenuItem>Copy</M17.GlassMenuItem></M17.GlassMenuContent></M17.GlassMenu>
    <D17.GlassDropdownMenu><D17.GlassDropdownMenuTrigger asChild><button id="d">Plain</button></D17.GlassDropdownMenuTrigger><D17.GlassDropdownMenuContent side={(/top|left|right/.exec(at)?.[0] as any) ?? 'bottom'}><D17.GlassDropdownMenuItem>Edit</D17.GlassDropdownMenuItem><D17.GlassDropdownMenuItem>Copy</D17.GlassDropdownMenuItem></D17.GlassDropdownMenuContent></D17.GlassDropdownMenu>
    <M17.GlassMenu><M17.GlassMenuTrigger id="o">Own</M17.GlassMenuTrigger><M17.GlassMenuContent><M17.GlassMenuItem>Edit</M17.GlassMenuItem><M17.GlassMenuItem>Copy</M17.GlassMenuItem></M17.GlassMenuContent></M17.GlassMenu>
  </div>
}
export function Flicked() { return <form className="min-h-dvh p-6 pt-20" onSubmit={(e) => { e.preventDefault(); (window as any).sent = new FormData(e.currentTarget).get('start') }}><Reel17 intro={false} aria-label="Start" name="start" defaultValue="2027-03-04T09:30" /><button type="submit">save</button></form> }

// round 19
import { GlassDateRangePicker as Range19 } from '@/components/liquid-glass/glass-date-range-picker'
export function RefusedDay() { return <form className="min-h-dvh p-6 pt-20" onSubmit={(e) => { e.preventDefault(); (window as any).sent = (window as any).sent + 1 || 1 }}><Reel17 intro={false} aria-label="Start" name="start" mode="date" value="2027-03-04" onValueChange={() => { (window as any).asked = ((window as any).asked ?? 0) + 1 }} /></form> }
export function HalfRange() { return <form className="p-6" onSubmit={(e) => { e.preventDefault(); (window as any).sent = ((window as any).sent ?? 0) + 1 }}><Range19 aria-label="Stay" name="stay" /><button type="submit">save</button></form> }

// round 20
import { useState as state20 } from 'react'
import { GlassDatePicker as Date20 } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker as Time20 } from '@/components/liquid-glass/glass-time-picker'
export function HalfReset() { const [r, sr] = state20<any>(null), [d, sd] = state20<any>(null), [t, st] = state20<any>(null); return <form className="grid gap-4 p-6" onSubmit={(e) => { e.preventDefault(); (window as any).sent = ((window as any).sent ?? 0) + 1 }}><Range19 aria-label="Stay" value={r} onValueChange={sr} /><Date20 aria-label="Day" value={d} onValueChange={sd} /><Date20 withTime aria-label="Day and time" value={d} onValueChange={sd} /><Time20 withSeconds aria-label="Time" value={t} onValueChange={st} /><button type="reset">reset</button><button type="submit">save</button></form> }

// the owner's two changes, 26 December
import { GlassSelect as Select21 } from '@/components/liquid-glass/glass-select'
import { GlassField as Field21, GlassFieldLabel as Label21 } from '@/components/liquid-glass/glass-field'
import { Checkbox as Box21 } from '@/components/liquid-glass/controls/Checkbox'
import { Switch as Switch21 } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider as Slider21 } from '@/components/liquid-glass/controls/RangeSlider'
export function NoWords() { return <div className="grid w-80 gap-6 bg-white p-8 text-neutral-900 dark:bg-neutral-950 dark:text-white"><Select21 label="Role" placeholder="Pick a role" options={[{ value: 'a', label: 'Admin' }, { value: 'b', label: 'Editor' }]} /><Select21 label="Plan" defaultValue="t" options={[{ value: 't', label: 'Team' }]} /><Field21><Label21>Beta</Label21><Box21 /></Field21><Field21><Label21>Mail</Label21><Switch21 /></Field21><Slider21 ariaLabel="Zoom" /><Slider21 showValue ariaLabel="Size" /></div> }

import { RadioGroup as Radio22 } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassFieldError as Error22 } from '@/components/liquid-glass/glass-field'
export function InField() { return <form className="grid w-80 gap-6 p-8" onSubmit={(e) => { e.preventDefault(); (window as any).sent = [...new FormData(e.currentTarget)].join('|') }}><Field21 name="pace"><Label21>Pace</Label21><Radio22 required value="" options={[{ value: 'a', label: 'Slow' }, { value: 'b', label: 'Fast' }]} /><Error22 /></Field21><Field21 name="size"><Label21>Size</Label21><Slider21 /></Field21><Slider21 ariaLabel="Zoom" name="zoom" /><button type="submit">save</button></form> }
