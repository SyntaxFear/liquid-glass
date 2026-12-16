'use client'
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { useTranslations } from 'next-intl'
import { save } from '@/app/[locale]/form/actions'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { Switch } from '@/components/liquid-glass/controls/Switch'
function Send() { const { pending } = useFormStatus(), t = useTranslations(); return <GlassButton type="submit" disabled={pending}>{t(pending ? 'saving' : 'save')}</GlassButton> }
export function Profile({ user }: { user: { name: string; city: string; on: boolean } }) {
  const [state, action] = useActionState(save, null as any), t = useTranslations(), v = state?.v ?? user
  return <form action={action} className="flex max-w-80 flex-col items-start gap-4"><GlassField name="name" invalid={!!state?.error}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue={v.name} className="w-full" /><GlassFieldError>{state?.error && t(state.error)}</GlassFieldError></GlassField><GlassSelect label="City" name="city" options={[{ value: 'a', label: 'Lisbon' }, { value: 'b', label: 'Tbilisi' }]} defaultValue={v.city} /><GlassField name="due"><GlassFieldLabel>{t('due')}</GlassFieldLabel><GlassDatePicker defaultValue={v.due || null} /></GlassField><GlassField name="price"><GlassFieldLabel>{t('price')}</GlassFieldLabel><GlassNumberInput defaultValue={v.price ? +v.price : 12.5} /></GlassField><Switch label="on" name="on" checked={v.on} /><Send /><p data-state="">{JSON.stringify(state)}</p></form>
}
