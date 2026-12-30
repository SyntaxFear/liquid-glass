import { useState, type ReactNode } from 'react'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassTimeZonePicker } from '@/components/liquid-glass/glass-time-zone-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
const O = ['Tea', 'Milk', 'Bread', 'Eggs'].map((label) => ({ value: label.toLowerCase(), label }))
const sq = <svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z" /></svg>
const icons = ['home', 'sun', 'leaf', 'cloud'].map((name) => ({ name, icon: sq }))
const places = [{ value: 'asia', label: 'Asia', children: [{ value: 'jp', label: 'Japan' }, { value: 'in', label: 'India' }] }, { value: 'eu', label: 'Europe', children: [{ value: 'pt', label: 'Portugal' }] }]
export const F: Record<string, (o: any) => ReactNode> = {
  tags: (o) => <GlassTagsInput defaultValue={['a', 'b']} {...o} />,
  choice: (o) => <GlassChoiceCardGroup defaultValue="tea" {...o}>{O.map((x) => <GlassChoiceCard key={x.value} value={x.value} title={x.label} />)}</GlassChoiceCardGroup>,
  choices: (o) => <GlassChoiceCardGroup multiple defaultValue={['tea']} {...o}>{O.map((x) => <GlassChoiceCard key={x.value} value={x.value} title={x.label} />)}</GlassChoiceCardGroup>,
  listbox: (o) => <GlassListbox options={O} defaultValue="tea" {...o} />,
  multi: (o) => <GlassMultiSelect options={O} defaultValue={['tea']} {...o} />,
  native: (o) => <GlassNativeSelect options={O} defaultValue="tea" {...o} />,
  combobox: (o) => <GlassCombobox options={O} defaultValue="tea" {...o} />,
  select: (o) => <GlassSelect label="Food" options={O} defaultValue="tea" {...o} />,
  otp: (o) => <GlassOtpInput length={4} defaultValue="12" {...o} />,
  phone: (o) => <GlassPhoneInput defaultValue="+995555123456" {...o} />,
  rating: (o) => <GlassRating defaultValue={3} {...o} />,
  knob: (o) => <GlassKnob label="Gain" defaultValue={30} {...o} />,
  number: (o) => <GlassNumberInput defaultValue={3} {...o} />,
  password: (o) => <GlassPasswordInput defaultValue="abc" {...o} />,
  rich: (o) => <GlassRichTextEditor defaultValue="<p>Hello</p>" {...o} />,
  reel: (o) => <GlassDateReel mode="date" defaultValue="2026-05-10" {...o} />,
  date: (o) => <GlassDatePicker defaultValue="2026-05-10" {...o} />,
  range: (o) => <GlassDateRangePicker defaultValue={['2026-05-10', '2026-05-12']} {...o} />,
  time: (o) => <GlassTimePicker defaultValue="10:30" {...o} />,
  color: (o) => <GlassColorPicker defaultValue="#ff0000" {...o} />,
  transfer: (o) => <GlassTransferList options={O} defaultValue={['tea']} {...o} />,
  poll: (o) => <GlassPoll question="Food" options={O} defaultValue="tea" {...o} />,
  polls: (o) => <GlassPoll multiple question="Food" options={O} defaultValue={['tea']} {...o} />,
  slots: (o) => <GlassBookingSlots slots={['2027-05-10T10:00', '2027-05-10T11:00', '2027-05-10T12:00']} defaultValue="2027-05-10T10:00" {...o} />,
  wheel: (o) => <GlassWheelPicker options={[1, 2, 3, 4, 5, 6]} defaultValue={3} {...o} />,
  recorder: (o) => <GlassShortcutRecorder defaultValue="mod+k" {...o} />,
  font: (o) => <GlassFontPicker defaultValue="Georgia" {...o} />,
  icon: (o) => <GlassIconPicker icons={icons} defaultValue="sun" {...o} />,
  iconpanel: (o) => <GlassIconPanel icons={icons} defaultValue="sun" {...o} />,
  country: (o) => <GlassCountryPicker defaultValue="GE" {...o} />,
  zone: (o) => <GlassTimeZonePicker defaultValue="Asia/Tbilisi" {...o} />,
  zonelocal: (o) => <GlassTimeZonePicker defaultValue="local" {...o} />,
  cascader: (o) => <GlassCascader options={places} defaultValue={['asia', 'jp']} {...o} />,
  month: (o) => <GlassMonthPicker defaultValue="2026-05" {...o} />,
  duration: (o) => <GlassDurationPicker defaultValue={5400} {...o} />,
  keypad: (o) => <GlassNumberKeypad defaultValue="12" {...o} />,
  masked: (o) => <GlassMaskedInput mask="##-##" defaultValue="1234" {...o} />,
  address: (o) => <GlassAddressInput legend="Address" defaultValue={{ country: 'GB', city: 'Leeds' }} {...o} />,
  card: (o) => <GlassCardInput defaultValue={{ number: '4242' }} {...o} />,
  xy: (o) => <GlassXYPad defaultValue={{ x: 20, y: 30 }} x={{ name: 'x' }} y={{ name: 'y' }} {...o} />,
  eq: (o) => <GlassEqualizer defaultValue={[1, 2, 3, 4, 5, 6]} {...o} />,
  gradient: (o) => <GlassGradientPicker defaultValue="linear-gradient(90deg, #ff2d55 0%, #6155f5 100%)" {...o} />,
  code: (o) => <GlassCodeEditor defaultValue="a = 1" {...o} />,
  input: (o) => <GlassInput defaultValue="abc" {...o} />,
  area: (o) => <GlassTextarea defaultValue="abc" {...o} />,
  seat: (o) => <GlassSeatPicker rows={[{ label: 'A', seats: ['1', '2', '3', '4'].map((n) => ({ id: 'A' + n, label: n })) }] as any} defaultValue={['A1']} {...o} />,
  checkbox: (o) => <Checkbox checked label="Yes" {...o} />,
  switch: (o) => <Switch checked label="Yes" {...o} />,
  slider: (o) => <RangeSlider value={30} label="Vol" {...o} />,
  radio: (o) => <RadioGroup options={O as any} value="tea" label="Food" {...o} />,
}
const w = (typeof window === 'undefined' ? {} : window) as any
export const Rig = () => { const [[k, out], set] = useState(['', false] as [string, boolean]); w.show = (a: string, b: boolean) => set([a, b]); w.keys = Object.keys(F)
  const it = k && <div id="it" key={k + out} className="w-[420px]">{F[k]({ name: 'v', 'aria-label': 'It', ...(out ? { form: 'one' } : {}) })}</div>
  return <main className="p-4"><form id="one"><p>One</p>{!out && it}<button type="reset" id="r1">Reset</button></form><form id="two"><input name="z" defaultValue="z" /><button type="reset" id="r2">Reset two</button></form>{out && it}<div className="h-[500px]" /></main> }
