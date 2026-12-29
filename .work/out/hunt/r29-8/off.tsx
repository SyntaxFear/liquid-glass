import { useState } from 'react'
import { GlassField, GlassFieldset, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'

const O = [{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }, { value: 'three', label: 'Three' }]
const P = [{ value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }, { value: 'ge', label: 'Georgia' }] }]
const S = ['2026-10-19T07:00', '2026-10-19T12:15', '2026-10-19T18:30', '2026-10-21T07:00', '2026-10-21T18:30']
const sun = <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6" /></svg>
const W = 'w-full'
type X = Record<string, any>
// [element, the first value when it is ours, name of value and of its callback]
const KIT: Record<string, [(p: X) => any, any?, string?]> = {
  input: [(p) => <GlassInput required className={W} {...p} />, ''],
  textarea: [(p) => <GlassTextarea required className={W} {...p} />, ''],
  select: [(p) => <GlassSelect required options={O} className={W} {...p} />, null],
  native: [(p) => <GlassNativeSelect required options={O} placeholder="Choose" {...p} />, ''],
  multi: [(p) => <GlassMultiSelect required options={O} className={W} {...p} />, []],
  combobox: [(p) => <GlassCombobox required options={O} className={W} {...p} />, null],
  checkbox: [(p) => <Checkbox required name="x" label="Agree" {...(p.onChange ? p : { checked: false })} />, false, 'checked'],
  switch: [(p) => <Switch required name="x" label="Agree" {...p} />, false, 'checked'],
  radio: [(p) => <RadioGroup required options={O} {...(p.onChange ? p : { ...p, value: undefined, value: '' })} />, '', 'value'],
  slider: [(p) => <RangeSlider name="x" label="Volume" {...p} />, 50, 'value'],
  number: [(p) => <GlassNumberInput required min={0} max={9} {...p} />, null],
  otp: [(p) => <GlassOtpInput required length={4} {...p} />, ''],
  password: [(p) => <GlassPasswordInput required className={W} {...p} />, ''],
  phone: [(p) => <GlassPhoneInput required defaultCountry="GE" className={W} {...p} />, ''],
  tags: [(p) => <GlassTagsInput required className={W} {...p} />, []],
  date: [(p) => <GlassDatePicker required today="2026-10-16" {...p} />, null],
  range: [(p) => <GlassDateRangePicker required today="2026-10-16" {...p} />, null],
  time: [(p) => <GlassTimePicker required {...p} />, null],
  color: [(p) => <GlassColorPicker {...(p.onValueChange ? p : { defaultValue: '#1e6ef4', ...p })} />, '#1e6ef4'],
  file: [(p) => <GlassFileUpload required name="x" {...p} />],
  rating: [(p) => <GlassRating required {...p} />, null],
  knob: [(p) => <GlassKnob {...(p.onValueChange ? p : { defaultValue: 40 })} />, 40],
  listbox: [(p) => <GlassListbox required options={O} className="w-64" {...p} />, null],
  toggles: [(p) => <GlassToggleGroup {...p}>{O.map((o) => <GlassToggleGroupItem key={o.value} value={o.value}>{o.label}</GlassToggleGroupItem>)}</GlassToggleGroup>, null],
  cards: [(p) => <GlassChoiceCardGroup required {...p}>{O.map((o) => <GlassChoiceCard key={o.value} value={o.value} title={o.label} />)}</GlassChoiceCardGroup>, null],
  reel: [(p) => <GlassDateReel name="x" {...(p.onValueChange ? p : { defaultValue: '2026-12-10T09:00' })} />, '2026-12-10T09:00'],
  rich: [(p) => <GlassRichTextEditor required {...p} />, ''],
  sign: [(p) => <GlassSignaturePad required className={W} {...p} />, null],
  address: [(p) => <GlassAddressInput name="x" required legend="Address" {...(p.onValueChange ? p : { defaultValue: { country: 'US' } })} />, { country: 'US' }],
  booking: [(p) => <GlassBookingSlots required today="2026-10-16" slots={S} className={W} {...p} />, null],
  card: [(p) => <GlassCardInput required name="x" className={W} {...p} />, undefined],
  cascader: [(p) => <GlassCascader required options={P} className={W} {...p} />, null],
  code: [(p) => <GlassCodeEditor required {...p} />, ''],
  country: [(p) => <GlassCountryPicker required className={W} {...p} />, null],
  drawing: [(p) => <GlassDrawingCanvas required className={W} {...p} />, null],
  duration: [(p) => <GlassDurationPicker required {...p} />, null],
  equalizer: [(p) => <GlassEqualizer name="x" {...p} />, [0, 0, 0, 0, 0]],
  font: [(p) => <GlassFontPicker required className={W} {...p} />, null],
  gradient: [(p) => <GlassGradientPicker {...p} />, 'linear-gradient(90deg, #ff2d55, #6155f5)'],
  icon: [(p) => <GlassIconPicker required icons={IC} {...p} />, null],
  masked: [(p) => <GlassMaskedInput required mask="@@-##" uppercase className={W} {...p} />, ''],
  month: [(p) => <GlassMonthPicker required {...p} />, null],
  keypad: [(p) => <GlassNumberKeypad required maxLength={4} {...p} />, ''],
  poll: [(p) => <GlassPoll required name="x" question="Where?" options={O.map((o) => ({ ...o, votes: 3 }))} {...p} />, null],
  seats: [(p) => <GlassSeatPicker rows={[{ label: 'A', seats: ['A1', 'A2', null, 'A3'] }, { label: 'B', seats: ['B1', 'B2', null, 'B3'] }]} {...p} />, []],
  shortcut: [(p) => <GlassShortcutRecorder required {...p} />, ''],
  zone: [(p) => <GlassTimeZonePicker required className={W} {...p} />, null],
  transfer: [(p) => <GlassTransferList required options={O} {...p} />, []],
  wheel: [(p) => <GlassWheelPicker><GlassWheel aria-label="Size" name="x" required options={['Small', 'Medium', 'Large']} {...(p.onValueChange ? p : { defaultValue: null })} /></GlassWheelPicker>, null],
  xy: [(p) => <GlassXYPad x={{ label: 'Cut', name: 'x' }} y={{ label: 'Res', name: 'x2' }} {...p} />, { x: 50, y: 50 }],
}
const IC = [{ name: 'sun', icon: sun, group: 'Sky' }, { name: 'moon', icon: sun, group: 'Sky' }, { name: 'star', icon: sun, group: 'Sky' }]
const w = window as any
w.KIT = Object.keys(KIT)
export const One = () => {
  const q = new URLSearchParams(location.search), [make, first, prop = 'value'] = KIT[q.get('part')!], mine = q.has('c') && first !== undefined
  const [value, set] = useState(first)
  w.value = value; w.all = [...(w.all ?? []), JSON.stringify(value)]
  const props = mine ? { [prop]: value, [prop === 'checked' || q.get('part') === 'radio' || q.get('part') === 'slider' ? 'onChange' : 'onValueChange']: (v: any) => { w.calls = (w.calls ?? 0) + 1; set(v) } } : {}
  const send = async (v: any) => { w.sent = v; w.times = (w.times ?? 0) + 1; await new Promise((r) => setTimeout(r, 200)); if (q.has('fail') && w.times === 1) return { x: 'Taken already.' } }
  const fields = <>
    <GlassField name="before"><GlassFieldLabel>Before</GlassFieldLabel><GlassInput className={W} /></GlassField>
    <GlassField name="x"><GlassFieldLabel>The part</GlassFieldLabel>{make(props)}<GlassFieldHint>A hint.</GlassFieldHint><GlassFieldError match="valueMissing">It is missing.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
    <GlassField name="after"><GlassFieldLabel>After</GlassFieldLabel><GlassInput className={W} /></GlassField>
  </>, foot = <><GlassFormMessage sent="Sent." /><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Send</GlassFormSubmit></div></>
  const f = q.get('frame'), [off, setOff] = useState(true); w.off = setOff
  if (f === 'off') return <GlassForm className="w-[36rem] max-w-full" onSubmit={send}><GlassFieldset disabled={off}>{fields}</GlassFieldset><button type="button" id="end">End</button>{foot}</GlassForm>
  if (f === 'sheet') return <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassForm onSubmit={send}><GlassSheetBody className="flex flex-col gap-4">{fields}</GlassSheetBody>{foot}</GlassForm></GlassSheetContent></GlassSheet>
  if (f === 'dialog') return <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Edit</GlassDialogTitle><GlassForm onSubmit={send}><div className="-mx-5 flex min-h-0 flex-col gap-4 overflow-y-auto px-5 py-2">{fields}</div>{foot}</GlassForm></GlassDialogContent></GlassDialog>
  return <GlassForm className="w-[36rem] max-w-full" onSubmit={send}>{fields}{foot}</GlassForm>
}
