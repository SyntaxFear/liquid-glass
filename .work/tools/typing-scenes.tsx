// @ts-nocheck
// The scenes of typing.cjs: every control that takes a value, wired in every way a developer wires one.
import * as React from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Checkbox, CheckboxPlain } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassColorPanel, GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassMenuCheckboxItem, GlassMenuRadioGroup, GlassMenuRadioItem } from '@/components/liquid-glass/glass-menu'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPromptInput, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassToolbar, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const { useState, useRef, useEffect, startTransition } = React
const w = window
w.S = {} // what the parent holds, by control
w.R = {} // the element a ref was given
w.N = {} // calls of the native handler, with what they said
const icon = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3v18M3 12h18" /></svg>
const O = [{ value: 'a', label: 'Lisbon', icon }, { value: 'b', label: 'Oslo', icon }, { value: 'c', label: 'Tbilisi', icon }]

// ── What React's own do: every step is held against these ──
// (A state that is set before React has told of the letter loses it in React's own: ours must do better there.)
const own = (Tag) => ({ onValueChange, onChange, onInputCapture, onBeforeInput, ...p }) => <Tag {...p} onChange={onChange || onValueChange ? (e) => (onChange?.(e), onValueChange?.(e.target.value)) : p.value !== undefined ? () => {} : undefined} />
const inGroup = (C) => (p) => <GlassInputGroup><C {...p} /></GlassInputGroup>
const RefInput = own('input'), RefArea = own('textarea')
export const TEXT = {
  'native input': RefInput,
  'native textarea': RefArea,
  Input: GlassInput,
  'Password Input': (p) => <GlassPasswordInput strength defaultVisible {...p} />,
  'Input Group': inGroup(GlassInputGroupInput),
  Textarea: GlassTextarea,
  'Input Group, textarea': inGroup(GlassInputGroupTextarea),
  'Prompt Input': (p) => <GlassPromptInput {...p} onSend={() => {}} />,
}
const digits = (t) => t.replace(/\D/g, '')
const mask = (t) => digits(t).slice(0, 8).replace(/(\d{4})(?=\d)/, '$1 ')
const makeStore = (first) => () => { let v = first; const l = new Set(); return { get: () => v, set: (n) => { v = n; l.forEach((f) => f()) }, sub: (f) => (l.add(f), () => l.delete(f)) } }
/** `value` and handlers, as the way `how` has them. `val` reads what a handler of the native event is given. */
const useWay = (how, id, first = '', val = (e) => e.target.value) => {
  const [q, setQ] = useState(first)
  const [, other] = useState(0)
  const [store] = useState(makeStore(first))
  const s = React.useSyncExternalStore(store.sub, store.get, store.get)
  const inStore = how.startsWith('store')
  w.S[id] = inStore ? s : q
  const bump = () => other((n) => n + 1)
  const late = (v) => setTimeout(() => setQ(v), 80)
  const ways = {
    none: { value: 'ab' },
    change: { onChange: (e) => setQ(val(e)) },
    input: { onInput: (e) => setQ(val(e)) },
    told: { onValueChange: (v) => setQ(v) },
    // Both, and each its own part of the work.
    both: { onChange: (e) => setQ(val(e)), onValueChange: bump },
    both2: { onChange: bump, onValueChange: (v) => setQ(v) },
    both3: { onInput: bump, onChange: (e) => setQ(val(e)), onValueChange: bump },
    capture: { onInputCapture: bump, onBeforeInput: bump, onKeyDown: bump, onSelect: bump, onChange: (e) => setQ(val(e)) },
    transition: { onChange: (e) => { const v = val(e); startTransition(() => setQ(v)) } },
    transitionTold: { onValueChange: (v) => startTransition(() => setQ(v)) },
    late: { onChange: (e) => late(val(e)) },
    lateTold: { onValueChange: late },
    store: { onChange: (e) => store.set(val(e)) },
    storeTold: { onValueChange: store.set },
    upper: { onChange: (e) => setQ(val(e).toUpperCase()) },
    upperTold: { onValueChange: (v) => setQ(v.toUpperCase()) },
    digits: { onChange: (e) => setQ(digits(val(e))) },
    digitsTold: { onValueChange: (v) => setQ(digits(v)) },
    mask: { onChange: (e) => setQ(mask(val(e))) },
    refuse: { onChange: (e) => val(e).length <= 6 && setQ(val(e)) },
    refuseTold: { onValueChange: (v) => v.length <= 6 && setQ(v) },
  }
  if (how === 'own') return { defaultValue: first === '' ? 'ab' : first }
  if (how === 'ownBoth') return { defaultValue: first === '' ? 'ab' : first, onChange: bump, onValueChange: bump }
  return { value: inStore ? s : q, ...ways[how] }
}
const Way = ({ how, id, C }) => {
  const p = useWay(how, id)
  return <C aria-label={id} name="n" ref={(el) => { if (el) w.R[id] = el.tagName }} {...p} />
}
class Safe extends React.Component { state = { bad: '' }; static getDerivedStateFromError(e) { return { bad: String(e) } } render() { return this.state.bad ? <p>{this.state.bad}</p> : this.props.children } }
const Form = ({ id, children, ...p }) => <form data-c={id} onSubmit={(e) => e.preventDefault()} className="w-80" {...p}><Safe>{children}</Safe></form>
/** The field in a GlassField, which listens too. */
const Fielded = ({ how, id, C }) => <GlassField name="n"><GlassFieldLabel>{id}</GlassFieldLabel><Way how={how} id={id} C={C} /><GlassFieldHint>Hint</GlassFieldHint><GlassFieldError /></GlassField>
const Registered = ({ id, C }) => {
  const f = useForm({ defaultValues: { n: 'ab' } })
  w.S[id] = f.watch('n')
  w.forms = { ...w.forms, [id]: f }
  return <C aria-label={id} {...f.register('n')} />
}
const Controlled = ({ id, C }) => {
  const f = useForm({ defaultValues: { n: '' } })
  w.S[id] = f.watch('n')
  w.forms = { ...w.forms, [id]: f }
  return <Controller name="n" control={f.control} render={({ field }) => <C aria-label={id} {...field} ref={(el) => (field.ref(el), el && (w.R[id] = el.tagName))} />} />
}
const Texts = ({ how, field }) => Object.entries(TEXT).map(([id, C]) => {
  const Kind = how === 'register' ? Registered : how === 'Controller' ? Controlled : field ? Fielded : Way
  return <Form key={id} id={id}><Kind how={how} id={id} C={C} /></Form>
})

// ── Fields that write what is typed in a way of their own ──
const plus = (C) => (p) => <C {...p} />
export const FIELDS = {
  'Number Input': { C: GlassNumberInput, first: null, val: (e) => (e.target.value === '' ? null : +e.target.value) },
  'Phone Input': { C: (p) => <GlassPhoneInput defaultCountry="GE" {...p} />, first: '' },
  'OTP Input': { C: (p) => <GlassOtpInput length={6} {...p} />, first: '' },
  'Tags Input': { C: GlassTagsInput, first: [] },
  Combobox: { C: (p) => <GlassCombobox options={O} {...p} />, first: null },
  'Multi Select': { C: (p) => <GlassMultiSelect options={O} {...p} />, first: [] },
  'Rich Text Editor': { C: GlassRichTextEditor, first: '' },
  'Editable Text': { C: GlassEditableText, first: '' },
  Filters: { C: (p) => <GlassFilters fields={[{ id: 'customer', label: 'Customer' }]} {...p} />, first: [{ field: 'customer', operator: 'contains', value: 'x' }] },
  Search: { C: (p) => <GlassSearch label="Search" layers={[{ value: 'apps', label: 'Apps', icon, items: [{ value: 'n', label: 'Notes' }] }]} onQueryChange={p.onValueChange} />, first: '' },
}
const FieldWay = ({ how, id }) => {
  const { C, first, val } = FIELDS[id]
  const own = how === 'own' || how === 'ownBoth'
  const { ref, ...p } = { ...useWay(own ? 'told' : how, id, first, val) }
  if (own) { delete p.value; p.defaultValue = first }
  if (how === 'none') p.value = first
  // (Its value is not its text: `onChange` only says what is typed.)
  const said = (e) => (w.N[id] = e.target.value)
  if (['Tags Input', 'Combobox', 'Multi Select'].includes(id) && how === 'both2') p.onChange = said
  return <C aria-label={id} {...(id === 'Search' || id === 'Filters' || id === 'Editable Text' ? {} : { name: 'n' })} {...p} />
}
const Fields = ({ how }) => Object.keys(FIELDS).map((id) => <Form key={id} id={id}><FieldWay how={how} id={id} /></Form>)

// ── What is chosen, and not written ──
const tree = [{ value: 'a', label: 'Notes' }, { value: 'b', label: 'Budget' }]
const steps = [{ value: 'a', label: 'Address' }, { value: 'b', label: 'Payment' }]
const files = [{ name: 'a', code: 'one', lang: 'ts' }, { name: 'b', code: 'two', lang: 'ts' }]
const pic = <div className="size-full bg-[#b3d8f6]" />
/** `v`: a name for the value, and for the handler. `from`, `to`: what a press makes of it. */
const v = 'value', vc = 'onValueChange'
export const CHOICES = {
  Checkbox: { C: (p) => <Checkbox label="Remember" {...p} />, v: 'checked', on: 'onChange', from: false, to: true },
  Switch: { C: (p) => <Switch label="Wifi" {...p} />, v: 'checked', on: 'onChange', from: false, to: true },
  'Checkbox, plain': { C: (p) => <CheckboxPlain aria-label="Row" {...p} />, v: 'checked', on: 'onChange', native: (e) => e.target.checked, own: 'defaultChecked', from: false, to: true },
  'Radio Group': { C: (p) => <RadioGroup label="Plan" options={O} {...p} />, v, on: 'onChange', own: 'value', from: 'a', to: 'b' },
  'Range Slider': { C: (p) => <RangeSlider label="Volume" {...p} />, v, on: 'onChange', own: 'value', from: 40, to: 41 },
  Knob: { C: (p) => <GlassKnob label="Gain" {...p} />, from: 40, to: 41 },
  Rating: { C: (p) => <GlassRating aria-label="Rating" {...p} />, from: 2, to: 4 },
  Toggle: { C: (p) => <GlassToggle {...p}>Pin</GlassToggle>, v: 'pressed', on: 'onPressedChange', own: 'defaultPressed', from: false, to: true },
  'Toggle Group': { C: (p) => <GlassToggleGroup aria-label="Align" {...p}><GlassToggleGroupItem value="a">Lisbon</GlassToggleGroupItem><GlassToggleGroupItem value="b">Oslo</GlassToggleGroupItem></GlassToggleGroup>, from: 'a', to: 'b' },
  Chip: { C: (p) => <GlassChip {...p}>By the water</GlassChip>, v: 'pressed', on: 'onPressedChange', own: 'defaultPressed', from: false, to: true },
  Tabs: { C: (p) => <GlassTabs aria-label="Range" options={O} {...p} />, from: 'a', to: 'b', alone: true },
  'Tab Bar': { C: (p) => <GlassTabBar aria-label="Sections" items={O} {...p} />, from: 'a', to: 'b' },
  Accordion: { C: (p) => <GlassAccordion {...p}><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Lisbon</GlassAccordionTrigger><GlassAccordionContent>One</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Oslo</GlassAccordionTrigger><GlassAccordionContent>Two</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>, from: ['a'], to: ['b'] },
  Collapsible: { C: (p) => <GlassCollapsible {...p}><GlassCollapsibleTrigger>More</GlassCollapsibleTrigger><GlassCollapsibleContent>Text</GlassCollapsibleContent></GlassCollapsible>, v: 'open', on: 'onOpenChange', own: 'defaultOpen', from: false, to: true },
  'Choice Card': { C: (p) => <GlassChoiceCardGroup aria-label="Delivery" {...p}><GlassChoiceCard value="a" title="Lisbon" /><GlassChoiceCard value="b" title="Oslo" /></GlassChoiceCardGroup>, from: 'a', to: 'b' },
  Listbox: { C: (p) => <GlassListbox aria-label="City" options={O} {...p} />, from: 'a', to: 'b' },
  Select: { C: (p) => <GlassSelect aria-label="City" options={O} {...p} />, from: 'a', to: 'b' },
  'Native Select': { C: (p) => <GlassNativeSelect aria-label="City" options={O} {...p} />, from: 'a', to: 'b', native: (e) => e.target.value },
  Stepper: { C: (p) => <GlassStepper aria-label="Checkout" steps={steps} {...p} />, from: 'b', to: 'a' },
  'Tree View': { C: (p) => <GlassTreeView aria-label="Files" items={tree} {...p} />, from: 'a', to: 'b' },
  'Code Block': { C: (p) => <GlassCodeBlock files={files} {...p} />, from: 'a', to: 'b' },
  'Reaction Bar': { C: (p) => <GlassReactionBar {...p} />, from: null, to: true },
  'Compare Slider': { C: (p) => <GlassCompareSlider before={pic} after={pic} {...p} />, from: 40, to: 41 },
  'Color Panel': { C: (p) => <GlassColorPanel aria-label="Colour" {...p} />, from: '#1e6ef4', to: '#112233' },
  'Date Picker': { C: (p) => <GlassDatePicker aria-label="Day" locale="en-GB" {...p} />, from: '2026-10-16', to: '2026-10-17' },
  'Time Picker': { C: (p) => <GlassTimePicker aria-label="Time" locale="en-GB" {...p} />, from: '09:30', to: '10:30' },
  'Date Reel': { C: (p) => <GlassDateReel aria-label="When" locale="en-GB" {...p} />, from: '2026-12-10T09:00', to: true },
  Calendar: { C: (p) => <GlassCalendar aria-label="Calendar" locale="en-GB" {...p} />, from: '2026-10-16', to: '2026-10-17' },
  'Prompt Tool': { C: (p) => <GlassPromptInput onSend={() => {}}><GlassPromptTool icon={icon} {...p}>Search</GlassPromptTool></GlassPromptInput>, v: 'pressed', on: 'onPressedChange', own: 'defaultPressed', from: false, to: true },
  'Color Picker': { C: (p) => <GlassColorPicker aria-label="Label" {...p} />, from: '#1e6ef4', to: '#112233' },
  'Date Range Picker': { C: (p) => <GlassDateRangePicker aria-label="Stay" locale="en-GB" {...p} />, from: ['2026-10-16', '2026-10-20'], to: ['2026-10-17', '2026-10-20'] },
  'Split Button': { C: (p) => <GlassSplitButton aria-label="Send" remember onAction={() => {}} actions={[{ value: 'a', label: 'Lisbon' }, { value: 'b', label: 'Oslo' }]} {...p} />, from: 'a', to: 'b' },
  'Signature Pad': { C: (p) => <GlassSignaturePad {...p} />, from: null, to: true },
  'File Upload': { C: (p) => <GlassFileUpload {...p} />, from: [], to: true },
  'Menu, checkbox': { C: (p) => <GlassDropdownMenu><GlassDropdownMenuTrigger>View</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassMenuCheckboxItem {...p}>Oslo</GlassMenuCheckboxItem></GlassDropdownMenuContent></GlassDropdownMenu>, v: 'checked', on: 'onCheckedChange', own: 'defaultChecked', from: false, to: true },
  'Menu, radio': { C: (p) => <GlassDropdownMenu><GlassDropdownMenuTrigger>Sort</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassMenuRadioGroup {...p}><GlassMenuRadioItem value="a">Lisbon</GlassMenuRadioItem><GlassMenuRadioItem value="b">Oslo</GlassMenuRadioItem></GlassMenuRadioGroup></GlassDropdownMenuContent></GlassDropdownMenu>, from: 'a', to: 'b' },
  'Toolbar Select': { C: (p) => <GlassToolbar aria-label="Text"><GlassToolbarSelect label="Style" options={O} {...p} /></GlassToolbar>, from: 'a', to: 'b' },
  'Toolbar Toggle Group': { C: (p) => <GlassToolbar aria-label="Text"><GlassToolbarToggleGroup label="Align" {...p}><GlassToolbarToggle value="a" label="Lisbon" icon={icon} /><GlassToolbarToggle value="b" label="Oslo" icon={icon} /></GlassToolbarToggleGroup></GlassToolbar>, from: 'a', to: 'b' },
  'Toolbar Toggle': { C: (p) => <GlassToolbar aria-label="Text"><GlassToolbarToggle label="Bold" icon={icon} {...p} /></GlassToolbar>, v: 'pressed', on: 'onPressedChange', own: 'defaultPressed', from: false, to: true },
}
/** Those whose types take a `name`: the form is to get what is shown. */
const SENT = ['Checkbox', 'Switch', 'Checkbox, plain', 'Radio Group', 'Range Slider', 'Knob', 'Rating', 'Choice Card', 'Listbox', 'Select', 'Native Select', 'Color Panel', 'Color Picker', 'Date Picker', 'Date Range Picker', 'Time Picker', 'Date Reel', 'File Upload', 'Signature Pad']
w.SENT = SENT
const Choice = ({ how, id }) => {
  const c = CHOICES[id], prop = c.v ?? v, on = c.on ?? vc
  const [q, setQ] = useState(c.from)
  w.S[id] = q
  if (how === 'own') { const p = { [c.own ?? (prop === 'value' ? 'defaultValue' : prop)]: c.from }; return <c.C {...(SENT.includes(id) ? { name: 'n' } : {})} {...p} {...(c.alone ? { value: q, onValueChange: setQ } : {})} /> }
  const read = c.native && prop === 'checked' ? c.native : (x) => x
  const ways = {
    // (Tabs' handler is not optional.)
    none: c.alone ? { [on]: () => {} } : {},
    told: { [on]: (x) => setQ(read(x)) },
    late: { [on]: (x) => { const n = read(x); setTimeout(() => setQ(n), 80) } },
    transition: { [on]: (x) => { const n = read(x); startTransition(() => setQ(n)) } },
    refuse: { [on]: () => setQ((n) => n) },
    change: { onChange: c.native ? (e) => setQ(c.native(e)) : (x) => (w.N[id] = String(x?.target?.value ?? x)) },
  }
  return <c.C {...(SENT.includes(id) ? { name: 'n' } : {})} {...{ [prop]: q }} {...ways[how]} />
}
const Choices = ({ how, only }) => <div className="grid grid-cols-2 gap-8">{Object.keys(CHOICES).filter((id) => !only || only.includes(id)).map((id) => <Form key={id} id={id}><Choice how={how} id={id} /></Form>)}</div>

// ── What a field says is wrong, in every way it is written: `window.say(words)` ──
const wide = 'w-full'
const WITH = {
  Input: <GlassInput className={wide} />, Textarea: <GlassTextarea className={wide} />, 'Input Group': <GlassInputGroup className={wide}><GlassInputGroupInput /></GlassInputGroup>,
  Select: <GlassSelect label="s" options={O} className={wide} />, Combobox: <GlassCombobox options={O} className={wide} />, Checkbox: <Checkbox label="Yes" checked={false} name="n" />,
  'Choice Card': <GlassChoiceCardGroup><GlassChoiceCard value="a" title="Lisbon" /><GlassChoiceCard value="b" title="Oslo" /></GlassChoiceCardGroup>,
  'Date Picker': <GlassDatePicker className={wide} />, 'OTP Input': <GlassOtpInput length={4} />, 'File Upload': <GlassFileUpload size="sm" className={wide} />,
}
let words; const hear = new Set()
const Stored = () => <>{React.useSyncExternalStore((f) => (hear.add(f), () => hear.delete(f)), () => words)}</>
const Alone = React.memo(() => <GlassFieldError match><Stored /></GlassFieldError>)
const Errors = ({ how }) => {
  const [m, set] = useState()
  w.say = (x) => { words = x; set(x); hear.forEach((f) => f()) }
  const ways = {
    match: () => <GlassFieldError match>{m}</GlassFieldError>, noMatch: () => <GlassFieldError>{m}</GlassFieldError>, mounted: () => m && <GlassFieldError match>{m}</GlassFieldError>,
    matchIf: () => <GlassFieldError match={!!m}>{m}</GlassFieldError>, empty: () => <GlassFieldError match>{m ?? ''}</GlassFieldError>, nodes: () => <GlassFieldError match={!!m}><b>{m}</b></GlassFieldError>,
    stored: () => <Alone />, two: () => <><GlassFieldError match={!!m}>{m}</GlassFieldError><GlassFieldError match={!!m}>{m && 'And more'}</GlassFieldError></>,
  }
  return <div className="grid max-w-md gap-4">{Object.entries(WITH).map(([id, c]) => <div key={id} data-c={id}><GlassField invalid={!!m}><GlassFieldLabel>{id}</GlassFieldLabel>{c}{ways[how]()}</GlassField></div>)}</div>
}
// ── `null` for a value that is a text or a list: `window.empty()` ──
const NULLED = {
  Input: (p) => <GlassInput {...p} />, Textarea: (p) => <GlassTextarea {...p} />, 'Password Input': (p) => <GlassPasswordInput {...p} />, 'Phone Input': (p) => <GlassPhoneInput {...p} />, 'OTP Input': (p) => <GlassOtpInput length={4} {...p} />,
  'Rich Text Editor': (p) => <GlassRichTextEditor {...p} />, 'Prompt Input': (p) => <GlassPromptInput onSend={() => {}} {...p} />, 'Multi Select': (p) => <GlassMultiSelect options={O} {...p} value={p.value && ['a']} />, 'Tags Input': (p) => <GlassTagsInput {...p} value={p.value && ['a']} />, 'File Upload': (p) => <GlassFileUpload {...p} value={p.value && []} />,
}
class Whole extends React.Component { state = {}; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <b>CRASH {this.state.e.message}</b> : this.props.children } }
const Nulled = () => { const [x, set] = useState('12'); w.put = set; return <div className="grid gap-4">{Object.entries(NULLED).map(([id, C]) => <div key={id} data-c={id}><Whole><C aria-label={id} value={x} onValueChange={() => {}} /></Whole></div>)}</div> }

const q = new URLSearchParams(location.search)
const how = q.get('how'), part = q.get('part')
export default () => <div className="flex flex-col gap-3">{part === 'text' ? <Texts how={how} field={q.has('field')} /> : part === 'fields' ? <Fields how={how} /> : part === 'errors' ? <Errors how={how} /> : part === 'nulls' ? <Nulled /> : <Choices how={how} />}</div>
