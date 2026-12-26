// @ts-nocheck
import * as React from 'react'
import { R } from './all'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as P from '@/components/liquid-glass/glass-popover'
import * as A from '@/components/liquid-glass/glass-accordion'
import * as C from '@/components/liquid-glass/glass-collapsible'
import * as T from '@/components/liquid-glass/glass-table'
import * as Sb from '@/components/liquid-glass/glass-sidebar'
import * as N from '@/components/liquid-glass/glass-navbar'
import * as Tb from '@/components/liquid-glass/glass-toolbar'
import * as Rz from '@/components/liquid-glass/glass-resizable-panels'
import * as Ca from '@/components/liquid-glass/glass-carousel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Switch as Sw } from '@/components/liquid-glass/controls/Switch'
import { Checkbox as Cb } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup as Rg } from '@/components/liquid-glass/controls/RadioGroup'
const Switch = () => { const [v, s] = React.useState(true); return <Sw label="Notifications" checked={v} onChange={s} /> }
const Check = () => { const [v, s] = React.useState(true); return <Cb label="Remember me" checked={v} onChange={s} /> }
const Radio = () => { const [v, s] = React.useState('a'); return <Rg label="Plan" value={v} onChange={s} options={[{ value: 'a', label: 'Free' }, { value: 'b', label: 'Team' }]} /> }
const Tabs = () => { const [v, s] = React.useState('day'); return <GlassTabs aria-label="Range" value={v} onValueChange={s} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]} /> }
const F = ({ l, children }) => <GlassField><GlassFieldLabel>{l}</GlassFieldLabel>{children}</GlassField>
const X = (k, p = {}) => { const Y = R[k]; return <Y {...p} /> }
export const SETS = {
  a: [['Field', <F l="Name">{X('Input')}</F>], ['Select', X('Select')], ['Combobox', X('Combobox')], ['Date', X('DatePicker')], ['Switch', <Switch />], ['Check', <Check />], ['Radio', <Radio />], ['Slider', X('RangeSlider')], ['Textarea', X('Textarea')], ['Buttons', <div className="flex gap-3"><GlassButton>Cancel</GlassButton><GlassButton material="tinted" className="bg-blue-600 text-white">Save</GlassButton></div>]],
  b: [['Tabs', <Tabs />], ['Number', X('NumberInput')], ['Group', X('ButtonGroup')], ['Toggles', X('ToggleGroup')], ['Split', X('SplitButton')], ['Soft', X('SoftButton')], ['Chip', X('Chip')], ['Rating', X('Rating')], ['Progress', X('Progress')], ['Menu', X('Menu')], ['Password', X('PasswordInput')], ['Badge', X('Badge')], ['Action', X('ActionButton')]],
  c: [['Search', X('Search')], ['Tags', X('TagsInput')], ['Multi', X('MultiSelect')], ['Listbox', X('Listbox')], ['Choice', X('ChoiceCard')], ['Upload', X('FileUpload')], ['Alert', X('Alert')], ['Stepper', X('Stepper')], ['Copy', X('CopyButton')], ['Avatars', X('AvatarGroup')], ['Slide', X('SlideToConfirm')], ['Otp', X('OtpInput')]],
  d: [['Calendar', X('Calendar')], ['Pagination', X('Pagination')], ['Time', X('TimePicker')], ['Phone', X('PhoneInput')], ['Native', X('NativeSelect')], ['Circle', X('ProgressCircle')], ['Table', X('Table')], ['Code', X('CodeBlock')], ['Chart', X('LineChart')], ['Desc', X('DescriptionList')], ['Prompt', X('PromptInput')]],
}
const q = new URLSearchParams(location.search), [c, s] = (q.get('at') || 'Card:a').split(':')
const Body = ({ row }) => <div data-body className={row ? 'flex flex-wrap items-center gap-3' : 'flex flex-col gap-4'}>{SETS[s].map(([k, e]) => <div key={k} data-c={k} className="min-w-0">{e}</div>)}</div>
const lines = Array.from({ length: 14 }, (_, i) => <span key={i} className="block h-3 rounded-full" style={{ width: 60 + (i * 37) % 40 + '%', background: ['#ff6b3d', '#64d2ff', '#d4d4d4', '#30d158'][i % 4] }} />)
const Under = () => <div aria-hidden className="absolute inset-0 -z-10 flex flex-col gap-12 p-6">{lines}</div>
const Where = {
  Page: () => <div className="w-96"><Body /></div>,
  Card: () => <GlassCard className="w-96 p-6"><Body /></GlassCard>,
  Panel: () => <GlassPanel className="w-96 p-6"><Body /></GlassPanel>,
  Dialog: () => <D.GlassDialog defaultOpen><D.GlassDialogContent><D.GlassDialogTitle>Settings</D.GlassDialogTitle><D.GlassDialogDescription>Change what you like.</D.GlassDialogDescription><Body /><D.GlassDialogFooter><D.GlassDialogClose>Cancel</D.GlassDialogClose><D.GlassDialogClose variant="solid">Save</D.GlassDialogClose></D.GlassDialogFooter></D.GlassDialogContent></D.GlassDialog>,
  Sheet: () => <S.GlassSheet defaultOpen side="right"><S.GlassSheetContent><S.GlassSheetTitle>Settings</S.GlassSheetTitle><Body /><S.GlassSheetFooter><S.GlassSheetClose variant="solid">Save</S.GlassSheetClose></S.GlassSheetFooter></S.GlassSheetContent></S.GlassSheet>,
  Popover: () => <P.GlassPopover defaultOpen><P.GlassPopoverTrigger>Open</P.GlassPopoverTrigger><P.GlassPopoverContent className="w-80"><P.GlassPopoverTitle>Settings</P.GlassPopoverTitle><Body /></P.GlassPopoverContent></P.GlassPopover>,
  Accordion: () => <A.GlassAccordion defaultValue={['x']} className="w-full"><A.GlassAccordionList><A.GlassAccordionItem value="x"><A.GlassAccordionTrigger>Settings</A.GlassAccordionTrigger><A.GlassAccordionContent><Body /></A.GlassAccordionContent></A.GlassAccordionItem><A.GlassAccordionItem value="y"><A.GlassAccordionTrigger>More</A.GlassAccordionTrigger><A.GlassAccordionContent>Text</A.GlassAccordionContent></A.GlassAccordionItem></A.GlassAccordionList></A.GlassAccordion>,
  Tiles: () => <A.GlassAccordion variant="tiles" defaultValue={['x']} className="w-96"><A.GlassAccordionItem value="x"><A.GlassAccordionTrigger>Settings</A.GlassAccordionTrigger><A.GlassAccordionContent><Body /></A.GlassAccordionContent></A.GlassAccordionItem><A.GlassAccordionItem value="y"><A.GlassAccordionTrigger>More</A.GlassAccordionTrigger><A.GlassAccordionContent>Text</A.GlassAccordionContent></A.GlassAccordionItem></A.GlassAccordion>,
  Collapsible: () => <GlassPanel className="w-96 p-1.5"><C.GlassCollapsible defaultOpen><C.GlassCollapsibleTrigger>Settings</C.GlassCollapsibleTrigger><C.GlassCollapsibleContent><Body /></C.GlassCollapsibleContent></C.GlassCollapsible></GlassPanel>,
  TabsPanel: () => { const [v, st] = React.useState('one'); return <div className="flex w-96 flex-col gap-5"><GlassTabs aria-label="P" value={v} onValueChange={st} options={[{ value: 'one', label: 'Account' }, { value: 'two', label: 'Team' }]} />{v === 'one' ? <GlassPanel className="p-5"><Body /></GlassPanel> : <Body />}</div> },
  Carousel: () => <Ca.GlassCarousel aria-label="Ca" slideSize="384px" className="w-full"><Ca.GlassCarouselSlides>{[1, 2, 3].map((n) => <Ca.GlassCarouselItem key={n}><div className="rounded-3xl bg-neutral-100 p-5 dark:bg-neutral-800">{n === 1 ? <Body /> : 'Slide ' + n}</div></Ca.GlassCarouselItem>)}</Ca.GlassCarouselSlides><Ca.GlassCarouselControls /></Ca.GlassCarousel>,
  Item: () => <GlassItemGroup aria-label="S" className="w-[34rem]">{SETS[s].map(([k, e]) => <GlassItem key={k} title={k} description="What it does" actions={<div data-c={k}>{e}</div>} />)}</GlassItemGroup>,
  Message: () => <div className="flex w-[32rem] flex-col"><GlassMessage name="Ana" time="14:02">Choose, please.</GlassMessage><GlassMessage name="Ana" time="14:03"><Body /></GlassMessage></div>,
  MessageMe: () => <div className="flex w-[32rem] flex-col"><GlassMessage from="me" time="14:03"><Body /></GlassMessage></div>,
  Table: () => <T.GlassTable aria-label="S" className="w-[36rem]"><T.GlassTableHeader><T.GlassTableRow><T.GlassTableHead>Name</T.GlassTableHead><T.GlassTableHead>Value</T.GlassTableHead></T.GlassTableRow></T.GlassTableHeader><T.GlassTableBody>{SETS[s].map(([k, e]) => <T.GlassTableRow key={k}><T.GlassTableCell>{k}</T.GlassTableCell><T.GlassTableCell><div data-c={k}>{e}</div></T.GlassTableCell></T.GlassTableRow>)}</T.GlassTableBody></T.GlassTable>,
  Sidebar: () => <Sb.GlassSidebarProvider shortcut={null} storageKey={null} className="min-h-[60rem] w-full"><Sb.GlassSidebar className="w-72"><Sb.GlassSidebarHeader>Wayfare</Sb.GlassSidebarHeader><Sb.GlassSidebarContent><Sb.GlassSidebarGroup><Sb.GlassSidebarGroupLabel>Filter</Sb.GlassSidebarGroupLabel><Sb.GlassSidebarGroupContent><Body /></Sb.GlassSidebarGroupContent></Sb.GlassSidebarGroup></Sb.GlassSidebarContent></Sb.GlassSidebar><div className="p-6">Page</div></Sb.GlassSidebarProvider>,
  Navbar: () => <div className="flex w-full flex-col gap-6">{chunk(SETS[s], 3).map((g, i) => <div key={i} className="relative w-full"><N.GlassNavbar><N.GlassNavbarBrand href="#">Wayfare</N.GlassNavbarBrand><N.GlassNavbarActions>{g.map(([k, e]) => <div key={k} data-c={k}>{e}</div>)}</N.GlassNavbarActions></N.GlassNavbar></div>)}</div>,
  Toolbar: () => <div className="flex w-full flex-col gap-4">{SETS[s].map(([k, e]) => <Tb.GlassToolbar key={k} aria-label={k}><Tb.GlassToolbarButton label="Undo" icon={<b>U</b>} /><div data-c={k}>{e}</div><Tb.GlassToolbarButton label="Redo" icon={<b>R</b>} /></Tb.GlassToolbar>)}</div>,
  Window: () => <div className="relative h-[60rem] w-full"><GlassFloatingWindow inline title="Shape" corner="top-end" width={340}><Body /></GlassFloatingWindow></div>,
  Resizable: () => <GlassPanel className="h-[60rem] w-[44rem]"><Rz.GlassResizablePanels><Rz.GlassResizablePanel defaultSize={50}><div className="p-5"><Body /></div></Rz.GlassResizablePanel><Rz.GlassResizableHandle label="R" /><Rz.GlassResizablePanel><p className="p-5">Right</p></Rz.GlassResizablePanel></Rz.GlassResizablePanels></GlassPanel>,
  Scroll: () => <GlassPanel className="w-96"><GlassScrollArea aria-label="G" className="h-[40rem]" contentClassName="p-5"><Body /></GlassScrollArea></GlassPanel>,
  Events: () => <GlassEventCalendar defaultEvents={[{ value: 'd', label: 'Dentist', start: '2026-10-13T09:00', end: '2026-10-13T10:45', tone: 'red' }]} defaultDate="2026-10-13" today="2026-10-13" view="day" views={['day']} from="08:00" to="18:00" className="h-[50rem] w-[34rem]" renderEvent={() => <Body />} />,
  Questionnaire: () => <GlassQuestionnaire aria-label="Q" questions={[{ id: 'who', title: 'Who is coming?', description: <Body />, options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two' }] }]} onComplete={() => {}} />,
}
const chunk = (a, n) => a.length ? [a.slice(0, n), ...chunk(a.slice(n), n)] : []
export function Comp() { const W = Where[c]; return <main className="relative isolate min-h-screen bg-white p-8 text-neutral-900 dark:bg-neutral-950 dark:text-white"><Under /><div data-where className="flex justify-center">{<W />}</div></main> }
