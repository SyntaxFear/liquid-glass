'use client'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
const o = [{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]
export const A = () => <main className="p-4"><GlassForm summary="Not yet" onSubmit={() => {}}>
  <GlassField name="a"><GlassFieldLabel optional="must">Name</GlassFieldLabel><GlassInput required /><GlassFieldError match="valueMissing">W.</GlassFieldError></GlassField>
  <RadioGroup label="Plan" name="plan" value="" required options={o} />
  <GlassField name="pay"><GlassFieldLabel>Pay by</GlassFieldLabel><RadioGroup value="" required options={o} /><GlassFieldError match="valueMissing">W.</GlassFieldError></GlassField>
  <GlassField name="due"><GlassFieldLabel>Due</GlassFieldLabel><GlassDatePicker required /><GlassFieldError match="valueMissing">W.</GlassFieldError></GlassField>
  <GlassField name="spd"><GlassFieldLabel>Speed</GlassFieldLabel><GlassSelect required options={o} /><GlassFieldError match="valueMissing">W.</GlassFieldError></GlassField>
  <GlassField name="ok"><Checkbox label="I agree" checked={false} required /><GlassFieldError match="valueMissing">W.</GlassFieldError></GlassField>
  <GlassFormSubmit>Join</GlassFormSubmit></GlassForm></main>
