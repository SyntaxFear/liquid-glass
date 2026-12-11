import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper, GlassStepperPanel, GlassStepperNext } from '@/components/liquid-glass/glass-stepper'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassResizablePanels, GlassResizablePanel, GlassResizableHandle } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
const O = ['Ana', 'Bea', 'Cid', 'Dov'].map((l) => ({ value: l.toLowerCase(), label: l }))
const TREE = [{ value: 'f', label: 'Folder', children: [{ value: 'x', label: 'Ex' }] }, { value: 'y', label: 'Why' }]
// name -> (props) => element; `value` and `onValueChange` go in
const V: Record<string, [any, (p: any) => any]> = {
  input: ['Hello', (p) => <GlassInput aria-label="c" {...p} />],
  textarea: ['Hello', (p) => <GlassTextarea aria-label="c" {...p} />],
  number: [5, (p) => <GlassNumberInput aria-label="c" {...p} />],
  password: ['secret', (p) => <GlassPasswordInput aria-label="c" {...p} />],
  phone: ['+995555123456', (p) => <GlassPhoneInput aria-label="c" {...p} />],
  otp: ['123', (p) => <GlassOtpInput length={4} aria-label="c" {...p} />],
  tags: [['one', 'two'], (p) => <GlassTagsInput aria-label="c" suggestions={['three']} {...p} />],
  select: ['ana', (p) => <GlassSelect label="c" options={O} {...p} />],
  native: ['ana', (p) => <GlassNativeSelect aria-label="c" options={O} {...p} />],
  combobox: ['ana', (p) => <GlassCombobox aria-label="c" options={O} {...p} />],
  multi: [['ana', 'bea'], (p) => <GlassMultiSelect aria-label="c" options={O} {...p} />],
  listbox: ['ana', (p) => <GlassListbox aria-label="c" options={O} {...p} />],
  listboxmany: [['ana'], (p) => <GlassListbox multiple marks="check" activation="manual" aria-label="c" options={O} {...p} />],
  knob: [40, (p) => <GlassKnob label="c" {...p} />],
  color: ['#ff0000', (p) => <GlassColorPicker aria-label="c" {...p} />],
  rating: [3, (p) => <GlassRating aria-label="c" {...p} />],
  calendar: ['2027-05-12', (p) => <GlassCalendar aria-label="c" {...p} />],
  date: ['2027-05-12', (p) => <GlassDatePicker aria-label="c" {...p} />],
  range: [['2027-05-12', '2027-05-14'], (p) => <GlassDateRangePicker aria-label="c" {...p} />],
  time: ['10:30', (p) => <GlassTimePicker aria-label="c" {...p} />],
  choice: ['ana', (p) => <GlassChoiceCardGroup aria-label="c" {...p}>{O.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />)}</GlassChoiceCardGroup>],
  togglegroup: ['ana', (p) => <GlassToggleGroup aria-label="c" {...p}>{O.map((o) => <GlassToggleGroupItem key={o.value} value={o.value}>{o.label}</GlassToggleGroupItem>)}</GlassToggleGroup>],
  tabs: ['ana', (p) => <GlassTabs aria-label="c" options={O} {...p} />],
  compare: [40, (p) => <GlassCompareSlider label="c" before={<div className="size-full bg-red-500" />} after={<div className="size-full bg-blue-500" />} className="h-40 w-80" {...p} />],
  signature: [{ text: 'Ana' }, (p) => <GlassSignaturePad aria-label="c" {...p} />],
  editor: ['<p>Hello</p>', (p) => <GlassRichTextEditor aria-label="c" {...p} />],
  accordion: [['ana'], (p) => <GlassAccordion multiple {...p}>{O.slice(0, 2).map((o) => <GlassAccordionItem key={o.value} value={o.value}><GlassAccordionTrigger>{o.label}</GlassAccordionTrigger><GlassAccordionContent>In {o.label}</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>],
  reactions: ['❤️', (p) => <GlassReactionBar aria-label="c" {...p} />],
  reel: ['2027-05-12', (p) => <GlassDateReel aria-label="c" {...p} />],
  filters: [[{ field: 'n', operator: 'contains', value: 'a' }], (p) => <GlassFilters fields={[{ id: 'n', label: 'Name' }]} {...p} />],
  slider: [40, ({ onValueChange, ...p }) => <RangeSlider label="c" onChange={onValueChange} {...p} />],
  switch: [true, ({ value, onValueChange, ...p }) => <Switch label="c" checked={value} onChange={onValueChange} {...p} />],
  checkbox: [true, ({ value, onValueChange, ...p }) => <Checkbox label="c" checked={value} onChange={onValueChange} {...p} />],
  radio: ['ana', ({ onValueChange, ...p }) => <RadioGroup label="c" options={O} onChange={onValueChange} {...p} />],
  tree: ['x', (p) => <GlassTreeView aria-label="c" items={TREE} defaultExpanded={['f']} {...p} />],
}
const Form = ({ children }: any) => <form className="flex w-80 flex-col items-start gap-3" onSubmit={(e) => { e.preventDefault(); (window as any).data = JSON.stringify([...new FormData(e.currentTarget)].filter(([, v]) => typeof v === 'string')) }}>{children}<button className="sent">send</button></form>
const S: Record<string, any> = {}
for (const [k, [value, make]] of Object.entries(V)) {
  const say = (v: any) => { (window as any).log.push(JSON.stringify(v)) }
  S[`off-${k}`] = () => <Form>{make({ name: 'c', disabled: true, value, onValueChange: say })}</Form>
  S[`offd-${k}`] = () => <Form>{make({ name: 'c', disabled: true, defaultValue: value, onValueChange: say })}</Form>
  S[`read-${k}`] = () => <Form>{make({ name: 'c', readOnly: true, value, onValueChange: say })}</Form>
  S[`no-${k}`] = () => { const [n, again] = useState(0); return <Form>{make({ name: 'c', value, onValueChange: (v: any) => { say(v); again(n + 1) } })}</Form> }
  S[`ok-${k}`] = () => { const [v, set] = useState(value); return <Form>{make({ name: 'c', value: v, onValueChange: (x: any) => { say(x); set(x) } })}</Form> }
}
S['kid-prompt'] = () => <GlassPromptInput disabled aria-label="p" model="a" models={[{ value: 'a', label: 'Model A' }, { value: 'b', label: 'OPENED' }]} onModelChange={(v: any) => { (window as any).log.push(v) }} onSend={() => {}} />
const KIDS: Record<string, any> = { on: <GlassButton>T</GlassButton>, glass: <GlassButton disabled>T</GlassButton>, soft: <GlassSoftButton disabled>T</GlassSoftButton>, plain: <button disabled>T</button> }
for (const [k, kid] of Object.entries(KIDS)) {
  S['kid-menu-' + k] = () => <GlassMenu><GlassMenuTrigger asChild>{kid}</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>OPENED</GlassMenuItem></GlassMenuContent></GlassMenu>
  S['kid-dropdown-' + k] = () => <GlassDropdownMenu><GlassDropdownMenuTrigger asChild>{kid}</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>OPENED</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
  S['kid-popover-' + k] = () => <GlassPopover><GlassPopoverTrigger asChild>{kid}</GlassPopoverTrigger><GlassPopoverContent>OPENED</GlassPopoverContent></GlassPopover>
  S['kid-dialog-' + k] = () => <GlassDialog><GlassDialogTrigger asChild>{kid}</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>OPENED</GlassDialogTitle></GlassDialogContent></GlassDialog>
  S['kid-sheet-' + k] = () => <GlassSheet><GlassSheetTrigger asChild>{kid}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>OPENED</GlassSheetTitle></GlassSheetContent></GlassSheet>
  S['kid-popconfirm-' + k] = () => <GlassPopconfirm asChild title="OPENED" onConfirm={() => {}}>{kid}</GlassPopconfirm>
  S['kid-collapsible-' + k] = () => <GlassCollapsible><GlassCollapsibleTrigger asChild>{kid}</GlassCollapsibleTrigger><GlassCollapsibleContent>OPENED</GlassCollapsibleContent></GlassCollapsible>
  S['kid-emoji-' + k] = () => <GlassEmojiPicker asChild onEmojiSelect={() => {}}>{kid}</GlassEmojiPicker>
}
const Box = ({ n }: any) => <div className="h-24 w-44 shrink-0 rounded-xl bg-blue-500 text-white">{n}</div>
S['misc-panels'] = () => <div className="h-60 w-[30rem] max-w-full border"><GlassResizablePanels><GlassResizablePanel defaultSize={30}>A</GlassResizablePanel><GlassResizableHandle label="h" /><GlassResizablePanel>B</GlassResizablePanel></GlassResizablePanels></div>
S['misc-strip'] = () => <div className="w-[26rem] max-w-full"><GlassScrollArea orientation="horizontal" arrows snap="start" aria-label="s" contentClassName="gap-3">{[1, 2, 3, 4, 5, 6].map((n) => <Box key={n} n={n} />)}</GlassScrollArea></div>
S['misc-timeline'] = () => { const [a, s] = useState(0); return <div className="w-[24rem] max-w-full"><GlassTimeline orientation="horizontal" aria-label="t" items={[0, 1, 2, 3, 4].map((i) => ({ id: String(i), title: 'Step number ' + i, timeLabel: 'May', active: i === a }))} /><button onClick={() => s(a + 1)}>go</button></div> }
S['misc-slide'] = () => <GlassSlideToConfirm onConfirm={() => { (window as any).log.push('confirmed') }}>Slide</GlassSlideToConfirm>
S['misc-slideoff'] = () => <GlassSlideToConfirm disabled onConfirm={() => { (window as any).log.push('confirmed') }}>Slide</GlassSlideToConfirm>
S['misc-splitoff'] = () => <GlassSplitButton disabled remember aria-label="s" actions={O as any} onAction={(v: any) => { (window as any).log.push(v) }} />
S['misc-stepper'] = () => <GlassStepper aria-label="s" linear={false} steps={O}>{O.map((o) => <GlassStepperPanel key={o.value} value={o.value}>In {o.label}<GlassStepperNext size="sm" /></GlassStepperPanel>)}</GlassStepper>
S['misc-pages'] = () => <GlassPagination total={200} pageSize={10} defaultPage={5} siblings={2} onPageChange={(p: any) => { (window as any).log.push(p) }} />
S['misc-pagesoff'] = () => <GlassPagination disabled total={200} pageSize={10} defaultPage={5} onPageChange={(p: any) => { (window as any).log.push(p) }} />
S['misc-rangecal'] = () => <GlassDateRangePicker aria-label="r" today="2027-05-01" maxDays={7} onValueChange={(v: any) => { (window as any).log.push(JSON.stringify(v)) }} />
S['misc-rangecal2'] = () => <GlassCalendar mode="range" aria-label="r" today="2027-05-01" defaultMonth="2027-05" maxDays={7} onValueChange={(v: any) => { (window as any).log.push(JSON.stringify(v)) }} />
S['misc-q'] = () => <GlassQuestionnaire disabled aria-label="q" questions={[{ id: 'a', title: 'Which?', options: O }]} defaultAnswers={{ a: 'bea' }} onComplete={(v: any) => { (window as any).log.push(JSON.stringify(v)) }} />
S['misc-edit'] = () => <GlassEditableText label="Name" disabled defaultValue="Ana" onSave={(v: any) => { (window as any).log.push(v) }} />
S['misc-edit2'] = () => <GlassEditableText label="Name" maxLength={5} submitOnBlur={false} defaultValue="Ana" onSave={(v: any) => { (window as any).log.push(v) }} />
S['misc-toggle'] = () => <GlassToggle pressed={false} onPressedChange={(v) => { (window as any).log.push(String(v)) }}>No</GlassToggle>
export const SCENES = S
