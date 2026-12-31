import { useRef, useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
const log = (...a: any[]) => void ((window as any).heard ??= []).push(a)
const T = createToaster()

/** Headphones: a battery in the button of a popover, three in it, a row that is swiped away and comes back by the toast. */
export function Devices() {
  const all = [{ id: 'case', name: 'Case', v: 64 }, { id: 'left', name: 'Left', v: 18 }, { id: 'right', name: 'Right', v: 22 }]
  const [list, set] = useState(all); const [on, setOn] = useState<string>('case'); const [cable, setCable] = useState(false)
  const now = list.find((x) => x.id === on) ?? list[0]
  const take = (id: string) => { const was = list; set((l) => l.filter((x) => x.id !== id)); T('Forgotten', { action: { label: 'Undo', onAction: () => set(was) } }) }
  return <div className="flex max-w-md flex-col items-start gap-5">
    <GlassPopover><GlassPopoverTrigger>Power <GlassBattery value={now?.v} charging={cable} aria-label="Charge" /></GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Charge</GlassPopoverTitle><GlassBattery size="lg" value={now?.v} charging={cable} label={now?.name} /><Switch label="On the cable" checked={cable} onChange={setCable} /><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>
    <GlassTabs aria-label="Which" value={now?.id ?? null} onValueChange={(v: any) => setOn(v)} options={list.map((x) => ({ value: x.id, label: x.name, icon: <GlassBattery value={x.v} showValue={false} aria-label={x.name} /> })) as any} />
    <GlassItemGroup aria-label="Devices">{list.map((x) => <GlassItem key={x.id} title={x.name} meta={<GlassBattery value={x.v} charging={cable} />} onClick={() => setOn(x.id)} swipeActions={[{ label: 'Forget', tone: 'red', removes: true, onSelect: () => take(x.id) }]} />)}</GlassItemGroup>
    <GlassAccordion><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Details</GlassAccordionTrigger><GlassAccordionContent><GlassBattery size="lg" value={now?.v} charging={cable} /></GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>
    <GlassToaster toaster={T} /></div>
}

/** Places: a sorted list of clocks, one on the back of a card, one in a dialog that is opened again. */
export function Clocks() {
  const [list, set] = useState([{ value: 'Asia/Tbilisi', label: 'Tbilisi' }, { value: 'Europe/Lisbon', label: 'Lisbon' }, { value: 'America/New_York', label: 'New York' }])
  const [at, setAt] = useState<string | undefined>(undefined); const [z, setZ] = useState('Asia/Tbilisi'); const [turned, setTurned] = useState(false)
  return <div className="flex max-w-md flex-col items-start gap-5">
    <GlassTabs aria-label="When" value={at ?? 'now'} onValueChange={(v: any) => setAt(v === 'now' ? undefined : v)} options={[{ value: 'now', label: 'Now' }, { value: '2026-12-31T21:59:00Z', label: 'Late' }, { value: '2027-01-01T00:01:00Z', label: 'New year' }] as any} />
    <GlassSortableList aria-label="Places" items={list.map((x) => ({ ...x, icon: undefined, trailing: <GlassAnalogClock size="sm" at={at} timeZone={x.value} /> }))} onItemsChange={(l: any) => set(l.map(({ value, label }: any) => ({ value, label })))} className="w-80" />
    <GlassFlipCard className="h-56 w-56" flipped={turned} onFlippedChange={setTurned} front={<div className="grid h-full place-items-center"><GlassAnalogClock seconds at={at} timeZone={z} label="Front" /></div>} back={<div className="grid h-full place-items-center"><GlassAnalogClock seconds at={at} timeZone={z} label="Back" /></div>} />
    <GlassButton onClick={() => setTurned(!turned)}>Turn</GlassButton>
    <GlassDropdownMenu><GlassDropdownMenuTrigger><GlassAnalogClock size="sm" variant="bare" className="w-5" at={at} timeZone={z} />Zone</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{list.map((x) => <GlassDropdownMenuItem key={x.value} onSelect={() => setZ(x.value)}>{x.label}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu>
    <GlassDialog><GlassDialogTrigger>Large</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>There</GlassDialogTitle><GlassAnalogClock seconds at={at} timeZone={z} /><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog></div>
}

const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="${c}"/><circle cx="300" cy="200" r="90" fill="white"/></svg>`)}`
const flats = ['Oslo', 'Porto', 'Kyoto', 'Lima', 'Hanoi'].map((name, i) => ({ id: name.toLowerCase(), name, c: ['#e07a5f', '#3d5a80', '#81b29a', '#f2cc8f', '#6d597a'][i] }))
/** Flats one goes through: passed or kept, taken back by a toast, a picture that opens large, a question on the card, tabs that show the kept ones. */
export function Flats() {
  const [said, setSaid] = useState<Record<string, string>>({}); const [tab, setTab] = useState('new'); const [like, setLike] = useState<Record<string, boolean>>({})
  const list = flats.filter((f) => (tab === 'new' ? !said[f.id] : said[f.id] === 'kept')); const [at, setAt] = useState(0)
  const say = (id: string, w: string) => { log(w, id); setSaid((s) => ({ ...s, [id]: w })); T(`${id} ${w}`, { action: { label: 'Undo', onAction: () => { log('undo', id); setSaid(({ [id]: _, ...s }) => s) } } }) }
  return <div className="flex w-full max-w-sm flex-col items-center gap-5"><GlassTabs aria-label="Show" value={tab} onValueChange={(v: any) => { setTab(v); setAt(0) }} options={[{ value: 'new', label: 'New' }, { value: 'kept', label: 'Kept' }] as any} />
    <GlassCardStack aria-label="Flats" value={at} onValueChange={(v) => { log('at', v); setAt(v) }} className="w-full" empty={<GlassButton onClick={() => { setSaid({}); setTab('new') }}>Start again</GlassButton>}>
      {list.map((f) => <article key={f.id} data-flat={f.id} className="flex flex-col gap-2"><GlassLightbox><GlassLightboxImage src={pic(f.c)} alt={f.name} className="aspect-[3/2] w-full" /></GlassLightbox><h3>{f.name}</h3>
        <GlassLikeButton pressed={!!like[f.id]} onPressedChange={(p: boolean) => setLike((l) => ({ ...l, [f.id]: p }))} aria-label={'Like ' + f.name} />
        <GlassPopover><GlassPopoverTrigger size="sm">Ask</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Ask about {f.name}</GlassPopoverTitle><GlassPopoverClose onClick={() => say(f.id, 'kept')}>Send and keep</GlassPopoverClose></GlassPopoverContent></GlassPopover>
        <GlassDialog><GlassDialogTrigger size="sm">Pass on</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Pass on {f.name}?</GlassDialogTitle><GlassDialogClose>No</GlassDialogClose><GlassDialogClose onClick={() => say(f.id, 'passed')}>Yes</GlassDialogClose></GlassDialogContent></GlassDialog>
        <GlassSoftButton onClick={() => say(f.id, 'kept')}>Keep</GlassSoftButton></article>)}</GlassCardStack>
    <output data-at="">{at}</output><GlassToaster toaster={T} /></div>
}
