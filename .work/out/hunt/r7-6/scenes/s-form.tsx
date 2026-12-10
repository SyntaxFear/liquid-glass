import { GlassField, GlassFieldLabel, GlassFieldHint, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const o = [{ value: 'a', label: 'Window seat' }, { value: 'b', label: 'Aisle seat' }, { value: 'c', label: 'No matter' }]
export default function S() {
  return (
    <form className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-10 text-neutral-900 dark:text-white" onSubmit={(e) => e.preventDefault()}>
      <h1 className="text-xl font-semibold">Book the night train</h1>
      <GlassFieldRow>
        <GlassField name="n"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Mina Aydın" className="w-full" /></GlassField>
        <GlassField name="e"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput placeholder="mina@example.com" className="w-full" /></GlassField>
      </GlassFieldRow>
      <GlassFieldRow>
        <GlassField name="s"><GlassFieldLabel>Seat</GlassFieldLabel><GlassSelect label="Seat" options={o} defaultValue="a" className="w-full" /></GlassField>
        <GlassField name="ns"><GlassFieldLabel>Carriage</GlassFieldLabel><GlassNativeSelect className="w-full"><option>Quiet</option><option>Family</option></GlassNativeSelect></GlassField>
      </GlassFieldRow>
      <GlassFieldRow>
        <GlassField name="c"><GlassFieldLabel>Going to</GlassFieldLabel><GlassCombobox options={o} defaultValue="b" className="w-full" /></GlassField>
        <GlassField name="g"><GlassFieldLabel>Guests</GlassFieldLabel><GlassNumberInput defaultValue={2} className="w-full" /></GlassField>
      </GlassFieldRow>
      <GlassFieldRow>
        <GlassField name="d"><GlassFieldLabel>Day</GlassFieldLabel><GlassDatePicker defaultValue="2026-10-12" className="w-full" /></GlassField>
        <GlassField name="t"><GlassFieldLabel>Time</GlassFieldLabel><GlassTimePicker defaultValue="09:30" className="w-full" /></GlassField>
      </GlassFieldRow>
      <GlassFieldRow>
        <GlassField name="p"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput defaultCountry="TR" className="w-full" /></GlassField>
        <GlassField name="pw"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput defaultValue="Kestrel-9" className="w-full" /></GlassField>
      </GlassFieldRow>
      <GlassField name="tags"><GlassFieldLabel optional="Optional">Tags</GlassFieldLabel><GlassTagsInput defaultValue={['sea', 'night']} className="w-full" /></GlassField>
      <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea placeholder="Anything we should know" className="w-full" /><GlassFieldHint>The guard reads it.</GlassFieldHint></GlassField>
      <GlassFileUpload className="w-full" />
      <RadioGroup label="Berth" value="lo" onChange={() => {}} options={[{ value: 'lo', label: 'Lower' }, { value: 'up', label: 'Upper' }]} />
      <Switch label="Wake me before the sea" checked onChange={() => {}} />
      <Checkbox label="I have read the rules" checked onChange={() => {}} />
      <div className="flex justify-end gap-3"><GlassButton>Cancel</GlassButton><GlassButton type="submit" material="tinted" className="bg-[#0088ff] text-white dark:bg-[#0091ff]">Book</GlassButton></div>
    </form>
  )
}
