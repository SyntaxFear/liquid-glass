import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { I, log, pic, wait } from './shared'
import { FavouriteIcon, Add01Icon, MinusSignIcon, Search01Icon, ArrowLeft01Icon, MoreHorizontalIcon } from '@hugeicons/core-free-icons'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { createLoadingBar, GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassHeading } from '@/components/liquid-glass/glass-typography'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, createConfirm, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLinks, GlassNavbarLink, GlassNavbarActions, GlassNavbarAction } from '@/components/liquid-glass/glass-navbar'
const eur = (n: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
const places = [['Lisbon', 'Portugal', 'Europe'], ['İzmir', 'Turkey', 'Europe'], ['Batumi', 'Georgia', 'Europe'], ['Kyoto', 'Japan', 'Asia'], ['Oaxaca', 'Mexico', 'Americas'], ['Essaouira', 'Morocco', 'Africa']].map(([label, description, group]) => ({ value: label.toLowerCase(), label, description, group }))
const names = ['Loft over the fish market', 'The lighthouse keeper’s house', 'Two rooms and a lemon tree', 'Boat with a stove', 'Attic, 104 steps up']
type H = { id: string; name: string; price: number; stars: number; count: number; hue: number; x: number; y: number; kind: string }
const homes: H[] = Array.from({ length: 24 }, (_, i) => ({ id: 'h' + i, name: names[i % 5] + (i > 4 ? `, ${i}` : ''), price: 60 + ((i * 97) % 300), stars: 3.2 + ((i * 7) % 18) / 10, count: 3 + i * 9, hue: (i * 53) % 360, x: 8 + ((i * 37) % 82), y: 14 + ((i * 29) % 70), kind: ['Flat', 'House', 'Boat'][i % 3] }))
const questions: any[] = [
  { id: 'who', title: 'Who is coming?', required: true, options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two of us' }, { value: 'family', label: 'A family', description: 'Beds next to each other' }], other: true },
  { id: 'need', type: 'multiple', title: 'What do you need there?', options: [{ value: 'desk', label: 'A desk' }, { value: 'cot', label: 'A cot' }, { value: 'dog', label: 'Room for a dog' }] },
  { id: 'late', type: 'scale', title: 'How late do you arrive?', minLabel: 'Noon', maxLabel: 'Night' },
  { id: 'note', type: 'text', title: 'Anything for the host?', placeholder: 'A birthday, a bad knee' }]
const G = ({ label, value, set, min = 0 }: any) => <GlassField orientation="horizontal"><GlassFieldLabel>{label}</GlassFieldLabel><GlassNumberInput className="w-32" min={min} max={9} value={value} onValueChange={(v) => { log(label, v); set(v ?? min) }} /></GlassField>
const I_ = ({ i }: any) => I(i)

function Card({ h, on, hover, open, saved, save, wide }: any) {
  return <GlassPanel data-h={h.id} data-on={on || undefined} className={`overflow-clip ${on ? 'ring-2 ring-blue-500' : ''} ${wide ? 'flex' : ''}`} onPointerEnter={() => hover?.(h.id)} onPointerLeave={() => hover?.(null)}>
    <div className={`relative ${wide ? 'w-36 shrink-0' : ''}`}><button className="block size-full" aria-label={`Open ${h.name}`} onClick={open}><img src={pic(h.hue)} alt="" className={wide ? 'size-full object-cover' : 'aspect-[3/2] w-full object-cover'} /></button><GlassToggle size="sm" tone="red" className="absolute end-2 top-2" aria-label={`Save ${h.name}`} icon={<I_ i={FavouriteIcon} />} pressed={saved} onPressedChange={save} /></div>
    <div className="flex min-w-0 flex-1 flex-col gap-1 p-3"><b className="truncate">{h.name}</b><span className="text-sm opacity-70">{h.kind}</span><GlassRating readOnly size="sm" value={h.stars} count={h.count} /><div className="flex items-center justify-between gap-2 pt-1"><span><b>{eur(h.price)}</b> a night</span><GlassButton size="sm" onClick={open}>Look</GlassButton></div></div>
  </GlassPanel>
}
function Stage({ rows, on, setOn, open, className = '' }: any) {
  const [zoom, setZoom] = useState(1), [layer, setLayer] = useState<any>('map')
  return (
    <div className={`relative isolate overflow-hidden rounded-3xl ${className}`} style={{ background: layer === 'map' ? 'linear-gradient(135deg,#a7d3e8 0 45%,#dfe9cf 45% 70%,#f0e6d2 70%)' : 'linear-gradient(135deg,#0f3d5c 0 45%,#2f5a34 45% 70%,#6b5a3a 70%)' }}>
      <div className="absolute inset-0 origin-center transition-transform" style={{ transform: `scale(${zoom})` }}>
        {rows.map((h: H) => <div key={h.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: h.x + '%', top: h.y + '%' }}>
          <GlassPopover onOpenChange={(o) => { log('pin', h.id, o); setOn(o ? h.id : null) }}><GlassPopoverTrigger className={`h-8 px-3 text-sm ${on === h.id ? 'font-bold' : ''}`} aria-label={`${h.name}, ${eur(h.price)}`}>{eur(h.price)}</GlassPopoverTrigger><GlassPopoverContent className="w-64"><img src={pic(h.hue)} alt="" className="aspect-[2/1] w-full rounded-xl object-cover" /><GlassPopoverTitle>{h.name}</GlassPopoverTitle><GlassRating readOnly size="sm" value={h.stars} count={h.count} /><GlassPopoverClose variant="solid" onClick={() => open(h)}>Look at it</GlassPopoverClose></GlassPopoverContent></GlassPopover></div>)}
      </div>
      <div className="absolute end-3 top-3 z-10"><GlassButtonGroup orientation="vertical" aria-label="Zoom"><GlassButtonGroupItem aria-label="Closer" onClick={() => setZoom((z) => Math.min(2, z + 0.25))}><I_ i={Add01Icon} /></GlassButtonGroupItem><GlassButtonGroupItem aria-label="Further away" disabled={zoom <= 1} onClick={() => setZoom((z) => Math.max(1, z - 0.25))}><I_ i={MinusSignIcon} /></GlassButtonGroupItem></GlassButtonGroup></div>
      <div className="absolute start-3 top-3 z-10"><GlassTabs size="sm" aria-label="Map" value={layer} onValueChange={setLayer} options={[{ value: 'map', label: 'Map' }, { value: 'air', label: 'From the air' }]} /></div>
    </div>)
}

function Find({ open }: any) {
  const [to, setTo] = useState<string | null>(null), [span, setSpan] = useState<any>(null), [g, setG] = useState({ adults: 2, kids: 0 }), [busy, setBusy] = useState(false), [on, setOn] = useState<string | null>(null), [saved, setSaved] = useState<string[]>([]), [max, setMax] = useState(400), [kinds, setKinds] = useState<string[]>([]), [some, setSome] = useState(8), [wrong, setWrong] = useState(false)
  const rows = homes.filter((h) => h.price <= max && (!kinds.length || kinds.includes(h.kind))), shown = rows.slice(0, some)
  const [bar] = useState(() => createLoadingBar())
  const search = async (e: any) => { e.preventDefault(); log('search', to, span, g); if (!to) { setWrong(true); return } setWrong(false); setBusy(true); bar.start?.(); await wait(900); bar.done?.(); setBusy(false); setSome(8) }
  const save = (h: H) => (v: boolean) => { log('save', h.id, v); setSaved((s) => (v ? [...s, h.id] : s.filter((x) => x !== h.id))); if (v) toast.success('Saved', { description: h.name, action: { label: 'Undo', onAction: () => setSaved((s) => s.filter((x) => x !== h.id)) } }) }
  const filters = <div className="flex flex-col gap-5"><RangeSlider label="A night at most" min={60} max={400} step={10} value={max} onChange={(v) => { log('max', v); setMax(v) }} /><GlassField><GlassFieldLabel>Kind</GlassFieldLabel><GlassMultiSelect className="w-full" options={['Flat', 'House', 'Boat'].map((v) => ({ value: v, label: v }))} value={kinds} onValueChange={(v) => { log('kinds', v); setKinds(v) }} placeholder="Any" /></GlassField></div>
  return (
    <main id="main" className="mx-auto flex max-w-7xl flex-col gap-4 px-4 pt-3 pb-24">
      <GlassTopLoadingBar controller={bar} />
      <form onSubmit={search} className="grid items-start gap-2 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1.5fr)_auto_auto]" data-t="search">
        <GlassField name="to" invalid={wrong && !to}><GlassCombobox size="lg" aria-label="Where to" placeholder="Where to?" options={places} value={to} onValueChange={(v) => { log('to', v); setTo(v) }} className="w-full" /><GlassFieldError match>{wrong && !to ? "Choose a place first." : null}</GlassFieldError></GlassField>
        <GlassDateRangePicker size="lg" aria-label="When" value={span} onValueChange={(v) => { log('span', v); setSpan(v) }} min="2026-12-25" minDays={2} nights={(n) => `${n} nights`} className="w-full" presets={[{ label: 'New Year', value: () => ['2026-12-30', '2027-01-02'] }]} />
        <GlassPopover><GlassPopoverTrigger>{`${g.adults + g.kids} guests`}</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>Guests</GlassPopoverTitle><G label="Adults" min={1} value={g.adults} set={(adults: number) => setG((x) => ({ ...x, adults }))} /><G label="Children" value={g.kids} set={(kids: number) => setG((x) => ({ ...x, kids }))} /><GlassPopoverClose variant="solid">Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
        <GlassButton size="lg" type="submit" material="tinted" className="bg-blue-600 text-white" icon={<I_ i={Search01Icon} />} iconPosition="start">Search</GlassButton>
      </form>
      <div className="flex items-center justify-between gap-2"><p aria-live="polite" className="text-sm opacity-70">{`${rows.length} places`}</p>
        <GlassPopover><GlassPopoverTrigger className="h-10">Filters</GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassPopoverTitle>Filters</GlassPopoverTitle>{filters}<GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover></div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Stage rows={shown} on={on} setOn={setOn} open={open} className="h-72 lg:sticky lg:top-24 lg:order-last lg:h-[calc(100dvh-8rem)]" />
        <div className="flex min-w-0 flex-col gap-4">
          {busy ? <GlassSkeleton label="Searching" lines={6} /> : <ul className="grid gap-3 sm:grid-cols-2">{shown.map((h) => <li key={h.id}><Card h={h} on={on === h.id} hover={setOn} open={() => open(h)} saved={saved.includes(h.id)} save={save(h)} /></li>)}</ul>}
          {some < rows.length && <GlassButton className="self-center" onClick={() => setSome((s) => s + 8)}>Show more</GlassButton>}
        </div>
      </div>
    </main>)
}

function Home({ h, back, trips }: any) {
  const [span, setSpan] = useState<any>(null), [month, setMonth] = useState<string | undefined>('2027-01'), [ask, setAsk] = useState(false), [chat, setChat] = useState(false), [msgs, setMsgs] = useState<any[]>([{ id: 1, text: 'Hello! Ask me anything about the house.' }]), [rules, setRules] = useState(false)
  const nights = span ? (Date.parse(span[1]) - Date.parse(span[0])) / 864e5 : 0
  return (
    <main id="main" className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pt-3 pb-28">
      <div className="flex items-center justify-between gap-2"><GlassButton icon={<I_ i={ArrowLeft01Icon} />} iconPosition="start" onClick={back}>All places</GlassButton><div className="flex gap-2"><GlassCopyButton value="https://example.com/h" label="Copy the link" copiedLabel="Copied" /><GlassDropdownMenu><GlassDropdownMenuTrigger aria-label="More"><I_ i={MoreHorizontalIcon} /></GlassDropdownMenuTrigger><GlassDropdownMenuContent align="end"><GlassDropdownMenuItem onSelect={() => toast('Reported')}>Report</GlassDropdownMenuItem><GlassDropdownMenuItem onSelect={() => setChat(true)}>Write to the host</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu></div></div>
      <GlassCompareSlider label="Summer and winter" before={<img src={pic(h.hue)} alt="In summer" className="size-full object-cover" />} after={<img src={pic(h.hue + 180)} alt="In winter" className="size-full object-cover" />} beforeLabel="Summer" afterLabel="Winter" className="aspect-[2/1] w-full rounded-3xl" />
      <GlassHeading level={1}>{h.name}</GlassHeading>
      <p>Your host is <GlassHoverCard><GlassHoverCardTrigger href="#ana">Ana Beridze</GlassHoverCardTrigger><GlassHoverCardContent><div className="flex items-center gap-3"><GlassAvatar name="Ana Beridze" size="lg" aria-hidden /><div><b>Ana Beridze</b><p className="text-sm opacity-70">Answers in an hour</p></div></div></GlassHoverCardContent></GlassHoverCard>, for nine years.</p>
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)]">
        <GlassCalendar aria-label="When" mode="range" value={span} onValueChange={(v: any) => { log('range', v); setSpan(v) }} month={month} onMonthChange={(m) => { log('month', m); setMonth(m) }} min="2026-12-26" unavailable={['2027-01-06', '2027-01-07', '2027-01-08']} marks={[{ date: '2027-01-14', tone: 'orange', label: 'Festival' }]} />
        <GlassPanel className="flex flex-col gap-4 self-start p-5"><p className="text-2xl font-semibold">{nights ? eur(nights * h.price) : eur(h.price)} <span className="text-sm font-normal opacity-70">{nights ? `for ${nights} nights` : 'a night'}</span></p>
          {span ? <GlassDescriptionList variant="bare" size="sm"><GlassDescriptionItem label="First day">{span[0]}</GlassDescriptionItem><GlassDescriptionItem label="Last day">{span[1]}</GlassDescriptionItem></GlassDescriptionList> : <p className="opacity-70">Choose the days in the calendar.</p>}
          <Checkbox label="I keep the house rules" checked={rules} onChange={setRules} />
          <GlassCollapsible><GlassCollapsibleTrigger>House rules</GlassCollapsibleTrigger><GlassCollapsibleContent>No shoes, no fires, and the cat stays in.</GlassCollapsibleContent></GlassCollapsible>
          <GlassButton size="lg" material="tinted" className="w-full bg-blue-600 text-white" disabled={!span || !rules} onClick={() => setAsk(true)}>Book it</GlassButton></GlassPanel>
      </div>
      <GlassDialog open={ask} onOpenChange={(o, d: any) => { log('ask', o, d?.reason); setAsk(o) }}><GlassDialogContent><GlassDialogTitle>Before you book</GlassDialogTitle><GlassQuestionnaire aria-label="Before you book" questions={questions} onAnswersChange={(a) => log('answers', a)} onComplete={async (a) => { log('booked', a); await wait(700); setAsk(false); toast.success('Booked', { description: h.name }); trips(h, span) }} /></GlassDialogContent></GlassDialog>
      <GlassSheet side="end" open={chat} onOpenChange={setChat}><GlassSheetContent><GlassSheetTitle>Ana Beridze</GlassSheetTitle><div className="flex min-h-0 flex-1 flex-col gap-3"><GlassMessageScroller aria-label="Chat" className="min-h-0 flex-1">{msgs.map((m) => <GlassMessage key={m.id} from={m.me ? 'me' : 'them'} time="12:40">{m.text}</GlassMessage>)}</GlassMessageScroller><GlassPromptInput placeholder="Write to Ana" onSend={({ text }) => { log('msg', text); setMsgs((x) => [...x, { id: x.length + 1, me: true, text }]); setTimeout(() => setMsgs((x) => [...x, { id: x.length + 1, text: 'Of course.' }]), 900) }} /></div></GlassSheetContent></GlassSheet>
    </main>)
}

function Trips({ trips, setTrips, find }: any) {
  const [ask] = useState(() => createConfirm())
  return (
    <main id="main" className="mx-auto flex max-w-3xl flex-col gap-5 px-4 pt-3 pb-24"><GlassHeading level={1}>Your trips</GlassHeading>
      {!trips.length ? <GlassEmptyState title="No trips yet" actions={<GlassEmptyStateAction onClick={find}>Find a place</GlassEmptyStateAction>}>They stand here once you have booked.</GlassEmptyState>
        : trips.map((t: any) => <GlassPanel key={t.id} className="flex flex-col gap-4 p-5" data-trip><div className="flex items-start justify-between gap-3"><div><b>{t.h.name}</b><p className="text-sm opacity-70">{t.span.join(' to ')}</p></div><GlassStatusDot tone="green" label="Booked" showLabel /></div>
          <GlassDatePicker aria-label="Come a day later" value={t.span[0]} onValueChange={(v) => { log('moved', v); if (v) { setTrips((x: any[]) => x.map((y) => (y === t ? { ...y, span: [v, y.span[1] < v ? v : y.span[1]] } : y))); toast.promise(wait(800), { loading: 'Asking the host', success: 'Moved', error: 'No' }) } }} min="2026-12-26" />
          <div className="flex flex-wrap gap-2"><GlassSplitButton aria-label="Tickets" actions={[{ value: 'get', label: 'Tickets' }, { value: 'mail', label: 'Send by mail' }, { value: 'print', label: 'Print' }]} onAction={async (v) => { log('ticket', v); await wait(500); toast('Done: ' + v) }} /><GlassButton onClick={async () => { const yes = await ask(); log('cancel', yes); if (yes) { const was = trips; setTrips((x: any[]) => x.filter((y) => y.id !== t.id)); toast('Trip cancelled', { action: { label: 'Undo', onAction: () => setTrips(was) } }) } }}>Cancel the trip</GlassButton></div></GlassPanel>)}
      <GlassDialog alert controller={ask.controller}><GlassDialogContent><GlassDialogTitle>Cancel this trip?</GlassDialogTitle><GlassDialogDescription>You get half of the money back.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" value="confirm">Cancel the trip</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </main>)
}

export default function Stay() {
  const [at, setAt] = useState<any>({ page: new URLSearchParams(location.search).get('at') ?? 'find', h: homes[2] }), go = (page: string, h = at.h) => { log('go', page); setAt({ page, h }); scrollTo(0, 0) }
  const [trips, setTrips] = useState<any[]>([])
  return (
    <div className="min-h-dvh bg-[#eef2f6] text-neutral-900 dark:bg-[#0e1217] dark:text-white">
      <GlassNavbar><GlassNavbarBrand href="#find" onClick={(e: any) => { e.preventDefault(); go('find') }}>Harbour</GlassNavbarBrand><GlassNavbarLinks aria-label="Main">{[['find', 'Find a place'], ['trips', 'Your trips']].map(([v, l]) => <GlassNavbarLink key={v} href={'#' + v} current={at.page === v} onClick={(e: any) => { e.preventDefault(); go(v) }}>{l}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid" onClick={() => toast('Signed in')}>Sign in</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
      {at.page === 'find' ? <Find open={(h: H) => go('home', h)} /> : at.page === 'home' ? <Home h={at.h} back={() => go('find')} trips={(h: H, span: any) => { setTrips((x) => [...x, { id: Date.now(), h, span }]); go('trips') }} /> : <Trips trips={trips} setTrips={setTrips} find={() => go('find')} />}
      <GlassToaster />
    </div>)
}
