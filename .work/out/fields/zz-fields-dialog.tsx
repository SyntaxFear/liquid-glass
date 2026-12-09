import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput } from '@/components/liquid-glass/glass-input-group'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
const o = ['Oslo', 'Lisbon', 'Accra'].map((label) => ({ value: label, label }))
export default function Demo() {
  return (
    <GlassDialog>
      <GlassDialogTrigger>Open</GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Trip</GlassDialogTitle>
        <GlassForm summary="Check these" onSubmit={() => {}}>
          <GlassField name="who"><GlassFieldLabel>Who</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError>Say who.</GlassFieldError></GlassField>
          <GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassCombobox options={o} className="w-full" /></GlassField>
          <GlassField name="many"><GlassFieldLabel>Many</GlassFieldLabel><GlassMultiSelect options={o} defaultValue={['Oslo']} className="w-full" /></GlassField>
          <GlassInputGroup disabled size="sm" className="w-full"><GlassInputGroupInput aria-label="Off" defaultValue="off" /><GlassInputGroupButton>Small</GlassInputGroupButton></GlassInputGroup>
          <GlassNativeSelect variant="soft" aria-label="Role" options={o} />
          <GlassFormSubmit>Send</GlassFormSubmit>
        </GlassForm>
      </GlassDialogContent>
    </GlassDialog>
  )
}
