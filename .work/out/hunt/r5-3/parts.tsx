import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
export const opts = ['Alpha', 'Beta', 'Gamma'].map((v) => ({ value: v.toLowerCase(), label: v }))
export const all = (c: string, v = true): Record<string, any> => ({
  input: <GlassInput aria-label="x" defaultValue={v ? 'Value' : ''} placeholder="Placeholder" className={c} />,
  textarea: <GlassTextarea aria-label="x" defaultValue={v ? 'Value' : ''} placeholder="Placeholder" className={c} />,
  group: <GlassInputGroup className={c}><GlassInputGroupText>https://</GlassInputGroupText><GlassInputGroupInput aria-label="x" defaultValue={v ? 'Value' : ''} /><GlassInputGroupButton>Go</GlassInputGroupButton></GlassInputGroup>,
  native: <GlassNativeSelect aria-label="x" options={opts} placeholder="Placeholder" defaultValue={v ? 'beta' : undefined} className={c} />,
  nativesoft: <GlassNativeSelect variant="soft" aria-label="x" options={opts} defaultValue={'beta'} className={c} />,
  select: <GlassSelect label="x" options={opts} placeholder="Placeholder" defaultValue={v ? 'beta' : undefined} className={c} />,
  combobox: <GlassCombobox aria-label="x" options={opts} placeholder="Placeholder" defaultValue={v ? 'beta' : undefined} className={c} />,
  multi: <GlassMultiSelect aria-label="x" options={opts} placeholder="Placeholder" defaultValue={v ? ['beta', 'gamma'] : undefined} className={c} />,
  tags: <GlassTagsInput aria-label="x" placeholder="Placeholder" defaultValue={v ? ['one', 'two'] : undefined} className={c} />,
  password: <GlassPasswordInput aria-label="x" defaultValue={v ? 'Value' : ''} className={c} />,
  phone: <GlassPhoneInput aria-label="x" defaultValue={v ? '+995555123456' : undefined} className={c} />,
  number: <GlassNumberInput aria-label="x" defaultValue={3} className={c} />,
  numberstack: <GlassNumberInput aria-label="x" layout="stacked" defaultValue={3} className={c} />,
  otp: <GlassOtpInput aria-label="x" className={c} />,
  date: <GlassDatePicker aria-label="x" defaultValue={v ? '2026-10-16' : undefined} className={c} />,
  datetime: <GlassDatePicker aria-label="x" withTime defaultValue={v ? '2026-10-16T09:00' : undefined} className={c} />,
  range: <GlassDateRangePicker aria-label="x" defaultValue={v ? ['2026-10-16', '2026-10-19'] : undefined} className={c} />,
  time: <GlassTimePicker aria-label="x" defaultValue={v ? '09:30' : undefined} className={c} />,
  rich: <GlassRichTextEditor aria-label="x" rows={3} defaultValue={v ? '<p>Value</p>' : ''} className={c} />,
  sign: <GlassSignaturePad aria-label="x" className={c} />,
  color: <GlassColorPicker defaultValue="#ff8d28" className={c} />,
  rating: <GlassRating aria-label="x" defaultValue={3} className={c} />,
  knob: <GlassKnob aria-label="x" defaultValue={40} className={c} />,
  file: <GlassFileUpload className={c} />,
  listbox: <GlassListbox aria-label="x" options={opts} defaultValue="beta" className={c} />,
  choice: <GlassChoiceCardGroup aria-label="x" defaultValue="a" className={c}><GlassChoiceCard value="a" title="First" description="With you on Thursday" trailing="$12" /><GlassChoiceCard value="b" title="Second" /></GlassChoiceCardGroup>,
  toggles: <GlassToggleGroup aria-label="x" defaultValue="a" className={c}><GlassToggleGroupItem value="a">List</GlassToggleGroupItem><GlassToggleGroupItem value="b">Board</GlassToggleGroupItem></GlassToggleGroup>,
  editable: <GlassEditableText aria-label="x" defaultValue="A name" className={c} />,
  reel: <GlassDateReel aria-label="x" defaultValue="2026-10-16T09:15" className={c} />,
  search: <GlassSearch layers={[{ value: 'a', label: 'Apps', items: opts }] as any} className={c} />,
  check: <Checkbox label="I agree" description="To the terms" />,
  switch: <Switch label="Notify me" description="By mail" />,
  radio: <RadioGroup label="Plan" value="pro" options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />,
  slider: <RangeSlider label="Volume" value={40} />,
})
export default () => null
