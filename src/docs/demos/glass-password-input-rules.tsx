import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'

const rules = [
  { label: '12 characters or more', test: /.{12}/ },
  { label: 'A number', test: /\d/ },
  { label: 'No part of your email', test: (password: string) => password !== '' && !/noor|ortiz/i.test(password) },
]

// Write a password: each rule is ticked as it is met. Save before all of them are, and the ones that
// are left turn red. The caret in the field, turn on Caps Lock: the field says so.
export default function Demo() {
  return (
    <GlassForm className="min-h-[21rem] max-w-80 self-center" onSubmit={() => new Promise<void>((done) => setTimeout(done, 900))}>
      <GlassField name="email">
        <GlassFieldLabel>Email</GlassFieldLabel>
        <GlassInput type="email" autoComplete="username" defaultValue="noor.ortiz@example.com" clearable={false} className="w-full" />
      </GlassField>
      <GlassField name="password">
        <GlassFieldLabel>New password</GlassFieldLabel>
        <GlassPasswordInput required rules={rules} className="w-full" />
        <GlassFieldError match="valueMissing">Choose a password.</GlassFieldError>
      </GlassField>
      <div className="flex items-center gap-4">
        <GlassFormMessage sent="Your password is changed." className="ps-4" />
        <GlassFormSubmit pendingLabel="Saving" successLabel="Saved" className="ms-auto">
          Save
        </GlassFormSubmit>
      </div>
    </GlassForm>
  )
}
