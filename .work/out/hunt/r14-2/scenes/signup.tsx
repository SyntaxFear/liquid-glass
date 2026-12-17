// @ts-nocheck
import { useRef, useState } from 'react'
import { wait, log, page } from './shared'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassStepper, GlassStepperPanel } from '@/components/liquid-glass/glass-stepper'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'

const steps = [{ value: 'account', label: 'Account' }, { value: 'phone', label: 'Phone' }, { value: 'code', label: 'Code' }]
export function Signup() {
  const [step, setStep] = useState('account'), [phone, setPhone] = useState(''), [answer, setAnswer] = useState(null), [agree, setAgree] = useState(false)
  return (
    <div className={page + ' flex flex-col items-center gap-6 px-6 py-12'}>
      <GlassToaster />
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <GlassCard className="w-full max-w-lg p-6">
        <GlassStepper steps={steps} value={step} onValueChange={setStep} aria-label="Sign up">
          <GlassStepperPanel value="account">
            <GlassForm onSubmit={async (v) => { log('account', v); await wait(500); if (v.email === 'mina@example.com') return { email: 'That address has an account.' }; setStep('phone') }}>
              <GlassFieldRow>
                <GlassField name="first"><GlassFieldLabel>First name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter your first name.</GlassFieldError></GlassField>
                <GlassField name="last"><GlassFieldLabel optional="Optional">Last name</GlassFieldLabel><GlassInput className="w-full" /></GlassField>
              </GlassFieldRow>
              <GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required placeholder="you@example.com" className="w-full" /><GlassFieldError match="valueMissing">Enter your email address.</GlassFieldError><GlassFieldError match="typeMismatch">Enter a whole email address.</GlassFieldError></GlassField>
              <GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required strength rules={[{ label: '8 characters or more', test: /.{8}/ }, { label: 'A number', test: /\d/ }]} className="w-full" /><GlassFieldError match="valueMissing">Choose a password.</GlassFieldError></GlassField>
              <GlassField name="born"><GlassFieldLabel>Date of birth</GlassFieldLabel><GlassDatePicker required max="2010-12-31" className="w-full" /><GlassFieldError>Enter your date of birth.</GlassFieldError></GlassField>
              <GlassField name="terms"><Checkbox label="I agree to the terms and the privacy policy" checked={agree} onChange={setAgree} required /><GlassFieldError match="valueMissing">You need to agree.</GlassFieldError></GlassField>
              <div className="flex items-center gap-4"><GlassFormMessage /><GlassFormSubmit className="ms-auto" pendingLabel="Checking" successLabel="Done">Continue</GlassFormSubmit></div>
            </GlassForm>
          </GlassStepperPanel>
          <GlassStepperPanel value="phone">
            <GlassForm onSubmit={async (v) => { log('phone', v); await wait(500); setStep('code') }}>
              <GlassField name="phone"><GlassFieldLabel>Phone</GlassFieldLabel><GlassPhoneInput required defaultCountry="GE" value={phone} onValueChange={setPhone} className="w-full" /><GlassFieldHint>We send you a code.</GlassFieldHint><GlassFieldError match="valueMissing">Enter your phone number.</GlassFieldError><GlassFieldError match="customError">That number is not complete.</GlassFieldError></GlassField>
              <div className="flex justify-between"><GlassButton type="button" onClick={() => setStep('account')}>Back</GlassButton><GlassFormSubmit>Send code</GlassFormSubmit></div>
            </GlassForm>
          </GlassStepperPanel>
          <GlassStepperPanel value="code">
            <div className="flex flex-col items-center gap-4">
              <p>Enter the code sent to {phone}</p>
              <GlassOtpInput aria-label="Code" groups={[3, 3]} onValueChange={() => setAnswer(null)} onComplete={async (c) => { log('code', c); await wait(300); setAnswer(c === '482196' ? 'right' : 'wrong'); if (c === '482196') toast.success('Welcome aboard', { description: 'Your account is ready.' }) }} success={answer === 'right'} invalid={answer === 'wrong'} />
              {answer === 'wrong' && <GlassAlert tone="red" title="That code is not right" />}
              <GlassButton size="sm" onClick={() => toast('A new code is on its way')}>Send again</GlassButton>
            </div>
          </GlassStepperPanel>
        </GlassStepper>
      </GlassCard>
    </div>
  )
}
