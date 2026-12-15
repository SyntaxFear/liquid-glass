// @ts-nocheck
import * as React from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassEmojiPicker } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
const w = window; w.calls = {}
const q = new URLSearchParams(location.search), [how, pick] = (q.get('at') ?? 'plain').split('~'), at = how.split('.')
const TWO = [{ value: 'a', label: 'Alpha' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma' }]
const SIG = { width: 200, height: 100, strokes: [[[10, 50, 0.5], [60, 20, 0.5], [120, 70, 0.5]]] }
// [name, element type, base props, value, event name, `value` prop, `default` prop]
const V = 'value', D = 'defaultValue', C = 'onValueChange'
const T = {
  Input: [GlassInput, {}, 'Lisbon', C, V, D], Group: [({ value, defaultValue, onValueChange, name, readOnly, required, disabled }) => <GlassInputGroup disabled={disabled}><GlassInputGroupText>https</GlassInputGroupText><GlassInputGroupInput {...clean({ value, defaultValue, onValueChange, name, readOnly, required })} /></GlassInputGroup>, {}, 'Lisbon', C, V, D],
  Textarea: [GlassTextarea, {}, 'Lisbon', C, V, D], Password: [GlassPasswordInput, {}, 'Lisbon', C, V, D], Number: [GlassNumberInput, {}, 12, C, V, D], Phone: [GlassPhoneInput, { defaultCountry: 'GE' }, '+995555123456', C, V, D], Otp: [GlassOtpInput, { length: 5 }, '4821', C, V, D], Tags: [GlassTagsInput, {}, ['sea', 'sun'], C, V, D],
  Rich: [GlassRichTextEditor, {}, '<p>Lisbon</p>', C, V, D], Editable: [GlassEditableText, { label: 'Name' }, 'Lisbon', C, V, D], Prompt: [GlassPromptInput, {}, 'Lisbon', C, V, D],
  Select: [GlassSelect, { label: 'Letter', options: TWO }, 'a', C, V, D], Native: [GlassNativeSelect, { options: TWO }, 'a', C, V, D], Combobox: [GlassCombobox, { options: TWO }, 'a', C, V, D], Multi: [GlassMultiSelect, { options: TWO }, ['a', 'c'], C, V, D],
  Date: [GlassDatePicker, {}, '2026-10-12', C, V, D], Range: [GlassDateRangePicker, {}, ['2026-10-06', '2026-10-12'], C, V, D], Time: [GlassTimePicker, {}, '14:30', C, V, D], Reel: [GlassDateReel, { mode: 'time' }, '14:30', C, V, D], Calendar: [GlassCalendar, { today: '2026-10-14' }, '2026-10-12', C, V, D],
  Color: [GlassColorPicker, {}, '#6155f5', C, V, D], Sign: [GlassSignaturePad, { className: 'h-28' }, SIG, C, V, D], File: [GlassFileUpload, { size: 'sm' }, [], C, V, D],
  Checkbox: [Checkbox, { label: 'Beta' }, true, 'onChange', 'checked', 'checked'], Switch: [Switch, { label: 'Beta' }, true, 'onChange', 'checked', 'checked'], Radio: [RadioGroup, { label: null, options: TWO }, 'a', 'onChange', V, V], Slider: [RangeSlider, { label: null }, 40, 'onChange', V, V],
  Cards: [GlassChoiceCardGroup, { children: TWO.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />) }, 'a', C, V, D], CardsMany: [GlassChoiceCardGroup, { multiple: true, children: TWO.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />) }, ['a'], C, V, D],
  Knob: [GlassKnob, {}, 40, C, V, D], Rating: [GlassRating, {}, 3, C, V, D], Listbox: [GlassListbox, { options: TWO }, 'a', C, V, D], ListboxMany: [GlassListbox, { options: TWO, multiple: true }, ['a'], C, V, D], Tree: [GlassTreeView, { items: TWO }, 'a', C, V, D],
  Toggle: [GlassToggle, { children: 'Beta' }, true, 'onPressedChange', 'pressed', 'defaultPressed'], ToggleGroup: [GlassToggleGroup, { children: TWO.map((o) => <GlassToggleGroupItem key={o.value} value={o.value}>{o.label}</GlassToggleGroupItem>) }, 'a', C, V, D],
  Chip: [GlassChip, { children: 'Beta' }, true, 'onPressedChange', 'pressed', 'defaultPressed'], Tabs: [Tabs1, { options: TWO }, 'a', C, V, D], TabBar: [GlassTabBar, { items: TWO.map((o) => ({ ...o, icon: <i>x</i> })) , options: TWO.map((o) => ({ ...o, icon: <i>x</i> })) }, 'a', C, V, D],
  Pagination: [GlassPagination, { pages: 5 }, 2, 'onPageChange', 'page', 'defaultPage'], Stepper: [GlassStepper, { steps: TWO }, 'b', C, V, D], Compare: [GlassCompareSlider, { before: <div style={{ background: '#08f', height: 120 }} />, after: <div style={{ background: '#f80', height: 120 }} /> }, 40, C, V, D],
  Accordion: [GlassAccordion, { children: TWO.map((o) => <GlassAccordionItem key={o.value} value={o.value}><GlassAccordionTrigger>{o.label}</GlassAccordionTrigger><GlassAccordionContent>Words of {o.label}</GlassAccordionContent></GlassAccordionItem>) }, ['a'], C, V, D],
  Collapsible: [GlassCollapsible, { children: [<GlassCollapsibleTrigger key="t">Beta</GlassCollapsibleTrigger>, <GlassCollapsibleContent key="c">Words</GlassCollapsibleContent>] }, false, 'onOpenChange', 'open', 'defaultOpen'],
  Emoji: [GlassEmojiPicker, {}, false, 'onOpenChange', 'open', 'defaultOpen'], Sortable: [GlassSortableList, {}, TWO, 'onItemsChange', 'items', 'defaultItems'],
}
function Tabs1({ defaultValue, value, onValueChange, disabled, readOnly, required, ...r }) { const [v, s] = React.useState(defaultValue ?? null); return <GlassTabs {...r} value={value ?? v} onValueChange={(x) => { onValueChange(x); s(x) }} /> }
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined))
const NOLABEL = new Set(['Tabs', 'TabBar', 'Pagination', 'Stepper', 'Compare', 'Accordion', 'Collapsible', 'Emoji', 'Sortable', 'Tree', 'Toggle', 'Chip', 'Calendar', 'Prompt', 'ToggleGroup', 'Editable'])
class Safe extends React.Component { state = {}; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <p data-broke>{String(this.state.e)}</p> : this.props.children } }
function One({ id }) {
  const [E, base, val, ev, vp, dp] = T[id], has = (m) => at.includes(m)
  const [off, setOff] = React.useState(false), [gone, setGone] = React.useState(false), [x, setX] = React.useState({})
  React.useEffect(() => { (w.set ??= {})[id] = { setOff, setGone, setX } })
  const p = { ...base, name: 'v', [ev]: (v) => { (w.calls[id] ??= []).push(v === undefined ? 'undefined' : JSON.stringify(v)) } }
  if (has('refuse')) p[vp] = val; else if (!has('empty')) p[dp] = val
  if (has('empty')) { if (['checked'].includes(dp)) p[dp] = false; if (id === 'Radio') p.value = '' }
  if (has('dis') || off) p.disabled = true
  if (has('ro')) p.readOnly = true
  if (has('req')) p.required = true
  if (has('many')) for (const k of ['options', 'items']) if (p[k]) p[k] = Array.from({ length: 1000 }, (_, i) => ({ value: 'a' + i, label: 'Row ' + i }))
  Object.assign(p, x)
  if (['Toggle', 'Chip', 'Pagination', 'Stepper', 'Compare', 'Accordion', 'Collapsible', 'Emoji', 'Tree', 'Editable', 'Prompt', 'Calendar', 'Sortable'].includes(id)) delete p.name
  let el = gone ? null : <E {...p} {...(NOLABEL.has(id) ? { 'aria-label': id } : {})} />
  if (has('inv') || has('field') || (!NOLABEL.has(id) && !has('bare'))) el = <GlassField {...(has('inv') ? { invalid: true } : {})} {...(has('field') ? { disabled: true } : {})}><GlassFieldLabel>{id}</GlassFieldLabel>{el}{has('inv') && <GlassFieldError match>No.</GlassFieldError>}</GlassField>
  if (has('fs')) el = <fieldset disabled>{el}</fieldset>
  return <div data-cell={id} style={{ width: 270, minWidth: 0 }}><p data-cap style={{ font: '10px sans-serif', color: '#e0e', marginBottom: 4 }}>{id}</p><Safe><form onSubmit={(e) => { e.preventDefault(); w.submitted = id }}>{el}</form></Safe></div>
}
export const Vals = () => { const only = pick ? pick.split('-') : null; return <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,270px)', gap: '22px 28px', padding: 24, alignItems: 'start' }} className="text-neutral-900 dark:text-white">{Object.keys(T).filter((i) => !only || only.includes(i)).map((id) => <One key={id} id={id} />)}</div> }
