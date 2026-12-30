import { useState } from 'react'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent, GlassAccordionList, GlassAccordionClose } from '@/components/liquid-glass/glass-accordion'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetDescription, GlassSheetFooter, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToaster, createToaster } from '@/components/liquid-glass/glass-toast'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'

export const CLASSES = ['text-right', 'text-center', 'text-justify', 'italic', 'underline', 'line-through', 'tracking-widest', 'break-all', 'leading-loose', 'text-3xl', 'whitespace-pre', 'whitespace-nowrap', 'uppercase', 'indent-8', 'font-bold', 'leading-none', 'columns-2', 'cms', 'text-white', 'cursor-pointer', 'select-none', 'hyphens-auto', 'tabular-nums']
const CMS = `.cms p{margin:0 0 1.25em}.cms ul{list-style:disc;padding-left:1.6em;margin:1em 0}.cms li{margin:.5em 0}.cms a{color:#06c;text-decoration:underline}.cms img,.cms svg,.cms canvas,.cms video{max-width:100%;height:auto}.cms table{border-collapse:collapse;width:100%;margin:1em 0}.cms td,.cms th{border:1px solid #ccc;padding:8px}.cms h2,.cms h3{font-size:1.8em;margin:1.2em 0 .5em}.cms button{font:inherit}.cms label{display:block;margin-bottom:.5em}.cms input{width:100%}`
const Cell = ({ n, children, w = 'w-80' }: { n: string; children: React.ReactNode; w?: string }) => <div data-c={n} className={`${w} max-w-full self-start`}>{children}</div>
const rows = [['Ana Beridze', 'Kazbek on foot', '3', '$640'], ['Mateo Silva', 'Tbilisi to Batumi', '7', '$1,480']]
export const A = () => (
  <div id="box" className="relative">
    <style>{CMS}</style>
    <div className="flex flex-wrap gap-6 p-2 text-neutral-900 dark:text-white">
      <Cell n="alert"><GlassAlert tone="orange" title="Card expires soon" actions={<GlassAlertAction>Renew</GlassAlertAction>}>It is good until the end of the month and then no more.</GlassAlert></Cell>
      <Cell n="tiles"><GlassAccordion variant="tiles" defaultValue={['a']}><GlassAccordionItem value="a"><GlassAccordionTrigger>When do you open?</GlassAccordionTrigger><GlassAccordionContent><p>From nine to six, every day but Monday of the week.</p></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Where do I park?</GlassAccordionTrigger><GlassAccordionContent><p>Behind.</p></GlassAccordionContent></GlassAccordionItem></GlassAccordion></Cell>
      <Cell n="pills"><GlassAccordion defaultValue={['a']}><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Shahada</GlassAccordionTrigger><GlassAccordionContent><p>The testimony that there is no god but Allah.</p></GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Salah</GlassAccordionTrigger><GlassAccordionContent><p>Five prayers.</p></GlassAccordionContent></GlassAccordionItem></GlassAccordionList><GlassAccordionClose aria-label="Close" className="absolute end-0 top-0" /></GlassAccordion></Cell>
      <Cell n="audio"><GlassAudioPlayer src="/none.wav" title="Night train" artist="Slow Line" label="Night train" /></Cell>
      <Cell n="avatar"><div className="flex items-center gap-2"><GlassAvatar name="Ana Beridze" size="lg" /><GlassAvatarGroup max={3}><GlassAvatar name="A B" /><GlassAvatar name="C D" /><GlassAvatar name="E F" /><GlassAvatar name="G H" /><GlassAvatar name="I J" /></GlassAvatarGroup><GlassBadge>Popular</GlassBadge></div></Cell>
      <Cell n="banner"><GlassBanner dismissible action={<GlassBannerAction>Timetable</GlassBannerAction>}>Night trains are back</GlassBanner></Cell>
      <Cell n="buttons"><div className="flex flex-wrap gap-2"><GlassButton>Save it</GlassButton><GlassButton material="tinted" className="bg-[#0088ff] text-white">Continue</GlassButton><GlassButtonGroup aria-label="g"><GlassButtonGroupItem>Day</GlassButtonGroupItem><GlassButtonGroupItem>Week</GlassButtonGroupItem></GlassButtonGroup></div></Cell>
      <Cell n="calendar"><GlassCalendar aria-label="Day" defaultValue="2026-12-16" /></Cell>
      <Cell n="card"><GlassCard className="p-5"><p>Two beds in the hut are ours for the night.</p></GlassCard></Cell>
      <Cell n="chips"><GlassChipGroup aria-label="Invited"><GlassChip onRemove={() => {}}>Kofi Mensah</GlassChip><GlassChip tone="green" dot>Paid</GlassChip><GlassChip size="sm">Small</GlassChip></GlassChipGroup></Cell>
      <Cell n="empty"><GlassEmptyState title="No trips yet" actions={<><GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction><GlassEmptyStateAction variant="quiet">Import</GlassEmptyStateAction></>}>The ones you plan stand here, the next one first.</GlassEmptyState></Cell>
      <Cell n="items"><GlassItemGroup aria-label="Messages"><GlassItem media={<GlassAvatar name="Ana Beridze" size="lg" />} title="Ana Beridze" description="The jeep leaves at six" meta="9:41" onClick={() => {}} /><GlassItem title="Kwame" description="Two beds" meta="8:12" /></GlassItemGroup></Cell>
      <Cell n="messages"><GlassMessage name="Nino" time="9:41" avatar={<GlassAvatar name="Nino" />}>The minibus leaves at seven, from platform 3.</GlassMessage><GlassMessage from="me" time="9:43" status="read">I have the tickets.</GlassMessage></Cell>
      <Cell n="navbar" w="w-[660px]"><GlassNavbar><GlassNavbarBrand href="#a">Slow Line</GlassNavbarBrand><GlassNavbarLinks aria-label="Slow"><GlassNavbarLink href="#b" current>Night trains</GlassNavbarLink><GlassNavbarLink href="#c">Harbours</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction>Subscribe</GlassNavbarAction></GlassNavbarActions></GlassNavbar></Cell>
      <Cell n="stepper" w="w-[500px]"><GlassStepper aria-label="Checkout" steps={['Address', 'Delivery', 'Payment'].map((v) => ({ value: v, label: v }))} defaultValue="Delivery" /></Cell>
      <Cell n="table" w="w-[500px]"><GlassTable aria-label="Bookings"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead>Trip</GlassTableHead><GlassTableHead numeric>Nights</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{rows.map((r) => <GlassTableRow key={r[0]}>{r.map((c, i) => <GlassTableCell key={i} numeric={i > 1}>{c}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody></GlassTable></Cell>
      <Cell n="tabs"><GlassTabs aria-label="Range" defaultValue="day" options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} /></Cell>
      <Cell n="timeline"><GlassTimeline aria-label="Order" items={[{ id: 'a', title: 'Ordered', timeLabel: 'Monday' }, { id: 'b', title: 'On the way', timeLabel: 'Today', body: 'With Tomasz, three stops before you', active: true }, { id: 'c', title: 'At your door' }]} /></Cell>
    </div>
  </div>
)
export const B = () => (
  <div id="box" className="relative">
    <style>{CMS}</style>
    <div className="flex flex-wrap gap-6 p-2 text-neutral-900 dark:text-white">
      <Cell n="input"><GlassField name="e"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput className="w-full" defaultValue="ana@example.com" /><GlassFieldHint>The boarding pass goes here.</GlassFieldHint></GlassField></Cell>
      <Cell n="textarea"><GlassField name="n"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea className="w-full" defaultValue="The gate code is 4118, ring twice and wait." /></GlassField></Cell>
      <Cell n="select"><GlassSelect label="Delivery" options={[{ value: 'a', label: 'Standard' }, { value: 'b', label: 'Express' }]} defaultValue="a" /></Cell>
      <Cell n="combobox"><GlassField name="to"><GlassFieldLabel>Flying to</GlassFieldLabel><GlassCombobox className="w-full" options={[{ value: 'AMS', label: 'Amsterdam', description: 'Schiphol' }, { value: 'ATH', label: 'Athens' }]} defaultValue="AMS" /></GlassField></Cell>
      <Cell n="checkbox"><Checkbox label="Send me the news" checked onChange={() => {}} /></Cell>
      <Cell n="switch"><Switch label="Let them comment" checked onChange={() => {}} /></Cell>
      <Cell n="radio"><RadioGroup label="Speed" options={[{ value: 'a', label: 'Slow' }, { value: 'b', label: 'Fast' }]} value="a" onChange={() => {}} /></Cell>
      <Cell n="slider"><RangeSlider label="Volume" value={40} onChange={() => {}} /></Cell>
      <Cell n="progress"><Progress label="Uploading" value={40} /></Cell>
      <Cell n="popover" w="w-72 h-72"><GlassPopover defaultOpen modal={false}><GlassPopoverTrigger>Remind me</GlassPopoverTrigger><GlassPopoverContent className="w-60"><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassPopoverDescription>We will send one notification, then leave you alone.</GlassPopoverDescription><GlassPopoverClose>Fine</GlassPopoverClose></GlassPopoverContent></GlassPopover></Cell>
    </div>
  </div>
)
const T = createToaster()
export const O = () => {
  const [o, set] = useState('')
  ;(window as any).go = (k: string) => (k === 'toast' ? T('Message sent', { description: 'To the whole design team', action: { label: 'Undo' }, duration: Infinity }) : set(k))
  const on = (k: string) => ({ open: o === k, onOpenChange: (n: boolean) => set(n ? k : '') })
  return (
    <div id="box" className="relative"><style>{CMS}</style>
      <div className="flex min-h-[600px] items-center justify-center gap-4 text-neutral-900 dark:text-white">
        <GlassDropdownMenu {...on('menu')}><GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem destructive>Delete the board</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
        <GlassSelect label="Delivery" options={[{ value: 'a', label: 'Standard' }, { value: 'b', label: 'Express' }]} defaultValue="a" {...on('select')} />
        <GlassTooltip {...on('tooltip')}><GlassTooltipTrigger>Tip</GlassTooltipTrigger><GlassTooltipContent>Copy the link of this page</GlassTooltipContent></GlassTooltip>
        <GlassDialog {...on('dialog')}><GlassDialogContent><GlassDialogTitle>Rename Board</GlassDialogTitle><GlassDialogDescription>Everyone on the team will see the new name as you type it.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
        <GlassSheet {...on('sheet')}><GlassSheetContent><GlassSheetTitle>Share Board</GlassSheetTitle><GlassSheetDescription>Anyone with the link can open it until you turn it off.</GlassSheetDescription><Switch label="Let them comment" labelSide="right" checked /><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
        <GlassToaster toaster={T} title="Notifications" />
      </div>
    </div>
  )
}
export const K = () => <p className="scale-95 rotate-1 opacity-80 blur-0 will-change-transform overflow-hidden rounded-3xl isolate pointer-events-none pointer-events-auto grayscale backdrop-blur">x</p>
