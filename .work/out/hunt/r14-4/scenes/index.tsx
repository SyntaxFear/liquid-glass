// @ts-nocheck
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassTooltip } from '@/components/liquid-glass/glass-tooltip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'

const q = new URLSearchParams(location.search)
const [what, pos = 'tl', room = 'box', size = 'md'] = (q.get('at') ?? '').split('~')
const log = (...a) => window.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
const cities = ['Amsterdam', 'Athens', 'Barcelona', 'Berlin', 'Copenhagen', 'Dublin', 'Helsinki', 'Istanbul', 'Kutaisi', 'Lisbon', 'London', 'Madrid', 'Oslo', 'Paris', 'Rome', 'Tbilisi', 'Vienna', 'Warsaw', 'Zagreb'].map((label) => ({ value: label, label }))
const svg = (c, w = 900, h = 600) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${c}"/><circle cx="${w / 3}" cy="${h / 3}" r="90" fill="#fff"/><path d="M0 ${h}L${w / 2} ${h / 2}L${w} ${h}z" fill="#234"/></svg>`)}`
const pics = ['#c8553d', '#5d8a6b', '#d9a441', '#3f6f9f'].map((c, i) => ({ src: svg(c, i === 1 ? 500 : 900, i === 1 ? 1000 : 600), alt: 'Picture ' + (i + 1), caption: 'A caption of the picture, number ' + (i + 1) }))
const Many = ({ Item }) => ['Rename', 'Duplicate', 'Share with the team', 'Move to the archive', 'Delete'].map((t) => <Item key={t} onSelect={() => log('pick', t)}>{t}</Item>)
const Form = () => <div className="flex flex-col gap-4 py-1">{['Name', 'Street', 'City', 'Postcode', 'Country', 'Phone'].map((n) => <GlassField key={n} name={n}><GlassFieldLabel>{n}</GlassFieldLabel><GlassInput className="w-full" /></GlassField>)}<GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea className="w-full" /></GlassField></div>
const steps = [{ title: 'This is your season', content: 'Every trip you lead, in one place.' }, { target: '#t1', title: 'Narrow it down', content: 'Press one or more, and only those trips stay in the list.' }, { target: '#t2', title: 'The far ones are below', content: 'The list is in the order of the days. It goes on for as long as you have trips.' }, { target: '#t3', title: 'Plan another', content: 'A name and a day are enough to begin with. The rest can wait.' }]
const Tour = () => { const [o, setO] = useState(false); return <><GlassButton size={size} onClick={() => setO(true)}>Tour</GlassButton><GlassTour open={o} onOpenChange={setO} steps={steps} /></> }
const Ctl = () => { const [v, setV] = useState([{ field: 'status', operator: 'is', value: ['Due'] }]); return <GlassFilters value={v} onValueChange={setV} fields={[{ id: 'customer', label: 'Customer' }, { id: 'status', label: 'Status', type: 'options', options: ['Paid', 'Due', 'Late'].map((x) => ({ value: x, label: x })) }, { id: 'placed', label: 'Placed', type: 'date' }, { id: 'total', label: 'Total', type: 'number' }]} /> }
const T = {
  select: () => <GlassSelect aria-label="City" placeholder="City" options={cities} defaultValue="Lisbon" onValueChange={(v) => log('v', v)} />,
  selectsearch: () => <GlassSelect aria-label="City" placeholder="City" options={cities} search="Search" onValueChange={(v) => log('v', v)} />,
  dropdown: () => <GlassDropdownMenu><GlassDropdownMenuTrigger size={size}>Options</GlassDropdownMenuTrigger><GlassDropdownMenuContent><Many Item={GlassDropdownMenuItem} /></GlassDropdownMenuContent></GlassDropdownMenu>,
  menu: () => <GlassMenu><GlassMenuTrigger size={size}>More</GlassMenuTrigger><GlassMenuContent><Many Item={GlassMenuItem} /><GlassMenuSub><GlassMenuSubTrigger>Move to</GlassMenuSubTrigger><GlassMenuSubContent>{cities.slice(0, 12).map((c) => <GlassMenuItem key={c.value} onSelect={() => log('pick', c.value)}>{c.label}</GlassMenuItem>)}</GlassMenuSubContent></GlassMenuSub></GlassMenuContent></GlassMenu>,
  context: () => <GlassContextMenu><GlassContextMenuTrigger role="group" aria-label="Card" className="grid h-16 w-24 place-items-center rounded-2xl bg-sky-300">Card</GlassContextMenuTrigger><GlassContextMenuContent><Many Item={GlassMenuItem} /></GlassContextMenuContent></GlassContextMenu>,
  popover: () => <GlassPopover><GlassPopoverTrigger size={size}>Remind</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassPopoverDescription>We will send one notification, then leave you alone.</GlassPopoverDescription><GlassInput aria-label="When" className="w-full" /><GlassPopoverClose>Done</GlassPopoverClose></GlassPopoverContent></GlassPopover>,
  popconfirm: () => <GlassPopconfirm title="Send to all 214 guests?" description="They get the letter at once. It cannot be called back." confirmLabel="Send" cancelLabel="Not yet" onConfirm={() => log('yes')}>Send</GlassPopconfirm>,
  popconfirmas: () => <GlassPopconfirm asChild title="Remove it?" description="The place goes back on sale." confirmLabel="Remove" cancelLabel="Keep" onConfirm={() => log('yes')}><GlassSoftButton>Remove</GlassSoftButton></GlassPopconfirm>,
  date: () => <GlassDatePicker aria-label="Day" defaultValue="2026-10-12" onValueChange={(v) => log('v', v)} />,
  datetime: () => <GlassDatePicker withTime aria-label="Day" defaultValue="2026-10-12T10:30" onValueChange={(v) => log('v', v)} />,
  range: () => <GlassDateRangePicker aria-label="Days" defaultValue={['2026-10-06', '2026-10-12']} presets={[{ label: 'Last 7 days', value: (t) => [t, t] }]} onValueChange={(v) => log('v', v)} />,
  time: () => <GlassTimePicker aria-label="Time" defaultValue="06:45" onValueChange={(v) => log('v', v)} />,
  timecols: () => <GlassTimePicker variant="columns" aria-label="Time" defaultValue="06:45" onValueChange={(v) => log('v', v)} />,
  color: () => <GlassColorPicker aria-label="Colour" defaultValue="#6155f5" swatches={['#ff383c', '#ff8d28', '#34c759']} />,
  emoji: () => <GlassEmojiPicker aria-label="Icon" onEmojiSelect={(v) => log('v', v)}>🌱</GlassEmojiPicker>,
  reaction: () => <GlassReactionBar onValueChange={(v) => log('v', v)} />,
  combobox: () => <GlassCombobox aria-label="To" options={cities} placeholder="City" className="w-40" onValueChange={(v) => log('v', v)} />,
  multi: () => <GlassMultiSelect aria-label="Stops" options={cities} defaultValue={['Oslo']} className="w-48" onValueChange={(v) => log('v', v)} />,
  tags: () => <GlassTagsInput aria-label="Tags" suggestions={cities.map((c) => c.value)} className="w-48" onValueChange={(v) => log('v', v)} />,
  phone: () => <GlassPhoneInput aria-label="Phone" defaultCountry="GE" className="w-60" />,
  search: () => <GlassSearch label="Find" placeholder="Find" layers={[{ value: 'c', label: 'Cities', items: cities }]} className="w-64" onAction={(i) => log('pick', i.value)} />,
  split: () => <GlassSplitButton aria-label="Send" actions={['Send', 'Send tomorrow at 9:00', 'Send without a sound'].map((l) => ({ value: l, label: l }))} onAction={(v) => log('pick', v)} menuLabel="Other ways" />,
  filters: Ctl,
  tooltip: () => <GlassTooltip content="A few words about what this does"><GlassButton size={size}>Info</GlassButton></GlassTooltip>,
  hover: () => <GlassHoverCard><GlassHoverCardTrigger href="#ana" payload={1}>Ana</GlassHoverCardTrigger><GlassHoverCardContent>{() => <p>Grew up in Stepantsminda and has walked to the glacier more than two hundred times.</p>}</GlassHoverCardContent></GlassHoverCard>,
  tour: Tour,
  lightbox: () => <GlassLightbox><div className="flex gap-1">{pics.map((p) => <GlassLightboxImage key={p.alt} {...p} className="size-12" />)}</div></GlassLightbox>,
  command: () => <GlassCommandDialog items={cities.map((c) => ({ ...c, group: c.label < 'I' ? 'First' : 'Second' }))} onAction={(i) => log('pick', i.value)}><GlassDialogTrigger size={size}>Find</GlassDialogTrigger></GlassCommandDialog>,
  sheet: () => <GlassSheet><GlassSheetTrigger size={size}>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Address</GlassSheetTitle><GlassSheetDescription>Where it goes.</GlassSheetDescription><GlassSheetBody><Form /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Cancel</GlassSheetClose><GlassSheetClose variant="solid">Save</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>,
  sheetsnap: () => <GlassSheet snapPoints={[0.45, 0.9]}><GlassSheetTrigger size={size}>Sheet</GlassSheetTrigger><GlassSheetContent className="h-[90dvh]"><GlassSheetTitle>Address</GlassSheetTitle><GlassSheetBody><Form /></GlassSheetBody></GlassSheetContent></GlassSheet>,
  sheetside: () => <GlassSheet side="right"><GlassSheetTrigger size={size}>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Address</GlassSheetTitle><GlassSheetBody><Form /></GlassSheetBody><GlassSheetFooter><GlassSheetClose variant="solid">Save</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>,
  dialog: () => <GlassDialog><GlassDialogTrigger size={size}>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Address</GlassDialogTitle><GlassDialogDescription>Where it goes.</GlassDialogDescription><Form /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Save</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  fab: () => <GlassFloatingActionButton label="Add" className="absolute" actions={['Photo', 'Note', 'Place', 'Expense', 'Person'].map((l) => ({ label: l, icon: <i>+</i>, onSelect: () => log('pick', l) }))} />,
}
const P = { tl: 'top-2 left-2', tr: 'top-2 right-2', bl: 'bottom-2 left-2', br: 'bottom-2 right-2', ml: 'top-1/2 left-2', mr: 'top-1/2 right-2' }
const X = { l: 'items-start', r: 'items-end' }
const Lines = ({ n = 14 }) => Array.from({ length: n }, (_, i) => <p key={i} className="py-3 text-sm">Line {i}: the ferry goes at eight and comes back at six.</p>)
// box: an app shell (the page itself never scrolls), the trigger in the scrolling part, at one of its edges after a scroll. page: the same in a page that scrolls.
function Edge() {
  const W = T[what], long = <div className="flex flex-col px-2"><Lines n={30} /><div id="here" className={`flex flex-col ${X[pos[1]]}`}><W /></div><p id="t1" className="mt-6">One</p><Lines n={30} /><p id="t2" className="self-end">Two at the end</p><p id="t3">Three</p></div>
  if (room === 'page') return <div className="bg-stage text-foreground">{long}</div>
  return <div className="flex h-dvh flex-col bg-stage text-foreground"><header className="flex h-12 shrink-0 items-center px-4 font-semibold">Trips</header><main id="box" className="relative min-h-0 flex-1 overflow-y-auto border-y border-current/20">{long}</main><footer className="h-12 shrink-0 px-4">Foot</footer></div>
}
export const SCENES = { edge: Edge }
