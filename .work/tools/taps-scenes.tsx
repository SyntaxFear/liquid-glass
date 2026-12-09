// @ts-nocheck
// The scenes of taps.cjs: whatever closes, removes or moves something under a finger, each over a page that is one big button.
import * as React from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAttachment } from '@/components/liquid-glass/glass-attachment'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'

import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import * as CM from '@/components/liquid-glass/glass-context-menu'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import * as M from '@/components/liquid-glass/glass-menu'
import * as N from '@/components/liquid-glass/glass-navbar'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import * as P from '@/components/liquid-glass/glass-popover'
import { GlassPromptInput, GlassPromptModel } from '@/components/liquid-glass/glass-prompt-input'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import * as S from '@/components/liquid-glass/glass-sheet'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'

const w: any = window
w.log = []
const say = (k: string) => w.log.push(k)
const { useState } = React
/** Takes what it holds off the page as soon as it is told: the app has done with it. */
const Once = ({ children }: any) => {
  const [on, set] = useState(true)
  return on ? children(() => { say('DID'); set(false) }) : null
}
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="700"><rect width="1500" height="700" fill="#0a84ff"/></svg>')}`
const cities = ['Tbilisi', 'Batumi', 'Kutaisi'].map((c) => ({ value: c, label: c }))
const shut = (o: boolean) => !o && say('DID')
const icon = <svg viewBox="0 0 24 24" className="size-5"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
const events = [{ value: 'a', label: 'Dentist', start: '2026-10-14T10:00', end: '2026-10-14T12:00' }]

export const SCENES: Record<string, () => React.ReactNode> = {
  lightbox: () => <GlassLightbox onOpenChange={shut}><GlassLightboxImage src={pic} alt="One" width={1500} height={700} style={{ width: 120, height: 60 }} /></GlassLightbox>,
  toast: () => <><GlassToaster /><GlassSoftButton onClick={() => toast('Saved', { duration: 60000, action: { label: 'Undo', onAction: () => say('DID') } })}>Open</GlassSoftButton></>,
  sheet: () => <S.GlassSheet onOpenChange={shut}><S.GlassSheetTrigger>Open</S.GlassSheetTrigger><S.GlassSheetContent><S.GlassSheetTitle>Sheet</S.GlassSheetTitle><p>Words</p><S.GlassSheetClose>Shut</S.GlassSheetClose></S.GlassSheetContent></S.GlassSheet>,
  window: () => { const [o, set] = useState(true); return <GlassFloatingWindow title="Layer" open={o} onOpenChange={(x) => { shut(x); set(x) }} onMinimizedChange={(x) => say(x ? 'DID' : 'OUT')} snap><div style={{ height: 160 }}>Body</div></GlassFloatingWindow> },
  voice: () => <Once>{(done) => <GlassVoiceInput mode="hold" onSend={done} onCancel={() => say('CANCEL')} />}</Once>,
  voicePress: () => <Once>{(done) => <GlassVoiceInput onSend={done} />}</Once>,
  slide: () => <Once>{(done) => <div style={{ width: 260 }}><GlassSlideToConfirm onConfirm={done}>Slide</GlassSlideToConfirm></div>}</Once>,
  slideShort: () => <Once>{(done) => <div style={{ width: 260 }}><GlassSlideToConfirm onConfirm={done} threshold={0.04}>Slide</GlassSlideToConfirm></div>}</Once>,
  item: () => <Once>{(done) => <div style={{ width: 300 }}><GlassItemGroup aria-label="Rows"><GlassItem title="Ana" description="Words" onClick={() => say('ROW')} swipeActions={[{ label: 'Delete', icon, tone: 'red', removes: true, onSelect: done }]} /></GlassItemGroup></div>}</Once>,
  tour: () => { const [o, set] = useState(false); return <><GlassSoftButton id="t1" onClick={() => set(true)}>Open</GlassSoftButton><GlassTour open={o} onOpenChange={(x) => { shut(x); set(x) }} steps={[{ target: '#t1', title: 'One', content: 'Words' }]} /></> },
  navbar: () => <N.GlassNavbar><N.GlassNavbarBrand href="#x">Name</N.GlassNavbarBrand><N.GlassNavbarLinks>{['Trips', 'Places'].map((t) => <N.GlassNavbarLink key={t} href="#x" onClick={() => say('DID')}>{t}</N.GlassNavbarLink>)}</N.GlassNavbarLinks></N.GlassNavbar>,
  chip: () => <Once>{(done) => <GlassChip onRemove={done}>Chip</GlassChip>}</Once>,
  fab: () => <GlassFloatingActionButton label="Add" actions={[{ label: 'Photo', icon, onSelect: () => say('DID') }, { label: 'Note', icon, onSelect: () => say('DID') }]} />,
  reactions: () => <Once>{(done) => <GlassReactionBar onValueChange={(v) => { say('PICK ' + v); done() }} />}</Once>,
  reactionsStay: () => <GlassReactionBar onValueChange={(v) => say('PICK ' + v)} />,
  tabbar: () => <Once>{(done) => <GlassTabBar aria-label="Bar" items={['One', 'Two', 'Three'].map((t) => ({ value: t, label: t, icon }))} onValueChange={done} />}</Once>,
  switch: () => <Once>{(done) => <Switch label="Fly" onChange={done} />}</Once>,
  checkbox: () => <Once>{(done) => <Checkbox label="Fly" onChange={done} />}</Once>,
  radio: () => <Once>{(done) => <RadioGroup label="Seat" options={[{ value: 'a', label: 'Window' }, { value: 'b', label: 'Aisle' }]} onChange={done} />}</Once>,
  choice: () => <Once>{(done) => <GlassChoiceCardGroup aria-label="Seat" onValueChange={done} className="w-60"><GlassChoiceCard value="a" title="Window" /><GlassChoiceCard value="b" title="Aisle" /></GlassChoiceCardGroup>}</Once>,
  range: () => <Once>{(done) => <div style={{ width: 240 }}><RangeSlider label="Room" onChange={done} /></div>}</Once>,
  knob: () => <Once>{(done) => <GlassKnob label="Gain" onValueChange={done} />}</Once>,
  number: () => <Once>{(done) => <GlassNumberInput aria-label="Count" defaultValue={2} onValueChange={done} />}</Once>,
  rating: () => <Once>{(done) => <GlassRating aria-label="Stars" onValueChange={done} />}</Once>,
  reel: () => <Once>{(done) => <GlassDateReel onValueChange={done} />}</Once>,
  compare: () => <div style={{ width: 280 }}><GlassCompareSlider before={<img src={pic} alt="a" />} after={<img src={pic} alt="b" />} /></div>,
  popover: () => <P.GlassPopover onOpenChange={shut}><P.GlassPopoverTrigger>Open</P.GlassPopoverTrigger><P.GlassPopoverContent><P.GlassPopoverTitle>Title</P.GlassPopoverTitle><P.GlassPopoverClose>Shut</P.GlassPopoverClose></P.GlassPopoverContent></P.GlassPopover>,
  dialog: () => <D.GlassDialog onOpenChange={shut}><D.GlassDialogTrigger>Open</D.GlassDialogTrigger><D.GlassDialogContent><D.GlassDialogTitle>Title</D.GlassDialogTitle><D.GlassDialogClose>Shut</D.GlassDialogClose></D.GlassDialogContent></D.GlassDialog>,
  menu: () => <M.GlassMenu onOpenChange={shut}><M.GlassMenuTrigger>Open</M.GlassMenuTrigger><M.GlassMenuContent>{['Rename', 'Copy'].map((k) => <M.GlassMenuItem key={k}>{k}</M.GlassMenuItem>)}</M.GlassMenuContent></M.GlassMenu>,
  dropdown: () => <DM.GlassDropdownMenu onOpenChange={shut}><DM.GlassDropdownMenuTrigger>Open</DM.GlassDropdownMenuTrigger><DM.GlassDropdownMenuContent>{['Rename', 'Copy'].map((k) => <DM.GlassDropdownMenuItem key={k}>{k}</DM.GlassDropdownMenuItem>)}</DM.GlassDropdownMenuContent></DM.GlassDropdownMenu>,
  context: () => <CM.GlassContextMenu onOpenChange={shut}><CM.GlassContextMenuTrigger asChild><div className="grid h-24 w-60 place-items-center bg-white dark:bg-black">Hold</div></CM.GlassContextMenuTrigger><CM.GlassContextMenuContent>{['Rename', 'Copy'].map((k) => <M.GlassMenuItem key={k}>{k}</M.GlassMenuItem>)}</CM.GlassContextMenuContent></CM.GlassContextMenu>,
  select: () => <GlassSelect label="City" placeholder="Go" options={cities} onValueChange={() => say('DID')} />,
  combobox: () => <GlassCombobox aria-label="City" options={cities} onValueChange={() => say('DID')} />,
  command: () => { const [o, set] = useState(false); return <><GlassSoftButton onClick={() => set(true)}>Open</GlassSoftButton><GlassCommandDialog open={o} onOpenChange={(x) => { shut(x); set(x) }} items={cities} /></> },
  date: () => <GlassDatePicker aria-label="Day" defaultValue="2026-10-14" onValueChange={() => say('DID')} />,
  time: () => <GlassTimePicker aria-label="Time" defaultValue="09:00" onValueChange={() => say('DID')} />,
  emoji: () => <GlassEmojiPicker onEmojiSelect={() => say('DID')}>Open</GlassEmojiPicker>,
  popconfirm: () => <GlassPopconfirm title="Delete it?" onConfirm={() => say('DID')}>Open</GlassPopconfirm>,
  questions: () => <Once>{(done) => <GlassQuestionnaire aria-label="Trip" onAnswersChange={() => say('PICK')} onComplete={done} questions={[{ id: 'who', title: 'Who?', options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two' }] }, { id: 'more', type: 'text', title: 'Anything else?' }]} />}</Once>,
  sortable: () => <Once>{(done) => <div style={{ width: 300 }}><GlassSortableList aria-label="Stops" items={cities} onItemsChange={done} /></div>}</Once>,
  calendar: () => { const [e, set] = useState(events); return <div style={{ width: 360 }}><GlassEventCalendar defaultDate="2026-10-14" events={e} onEventsChange={(x) => { say('DID'); set(x) }} onCreate={() => void say('DID')} /></div> },
  prompt: () => <div style={{ width: 340 }}><GlassPromptInput aria-label="Message" onSend={() => say('DID')}><GlassPromptModel models={[{ value: 'a', label: 'Deep' }, { value: 'b', label: 'Fast' }]} onValueChange={() => say('PICK')} /></GlassPromptInput></div>,
  banner: () => <Once>{(done) => <div style={{ width: 380 }}><GlassBanner dismissible onOpenChange={done}>News</GlassBanner></div>}</Once>,
  alert: () => <Once>{(done) => <div style={{ width: 340 }}><GlassAlert title="News" dismissible onOpenChange={done} /></div>}</Once>,
  attachment: () => <Once>{(done) => <GlassAttachment file={{ name: "a.pdf", size: 1200 }} onRemove={done} />}</Once>,
}
class Safe extends React.Component { state = {}; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <pre>BROKEN {String(this.state.e)}</pre> : this.props.children } }
export default function Taps() {
  const [now, set] = useState({ id: '', n: 0 })
  w.show = (id) => { w.log = []; set((was) => ({ id, n: was.n + 1 })) }
  const Scene = SCENES[now.id]
  return (
    <>
      <button data-under="" onClick={() => say('UNDER')} className="fixed inset-0 bg-stage text-left align-bottom">page</button>
      <div key={now.n} data-scene={now.id} className="fixed top-[300px] left-5 z-10">{Scene && <Safe><Scene /></Safe>}</div>
    </>
  )
}
