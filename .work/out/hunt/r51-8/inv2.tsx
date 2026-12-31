'use client'
// A trip in three steps in ONE GlassForm, as the pages of Form, Field and Stepper write them; fields without a GlassFieldError.
import { useRef, useState } from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const F = ({ n, e }: { n: string; e?: boolean }) => <GlassField name={n}><GlassFieldLabel>{n}</GlassFieldLabel><GlassInput required className="w-full" />{e && <GlassFieldError match="valueMissing">Write it.</GlassFieldError>}</GlassField>
const Steps = ({ how, e }: { how: 'all' | 'first'; e?: boolean }) => {
  const [step, setStep] = useState('a'); const box = useRef<HTMLDivElement>(null)
  const check = () => { const mine = [...box.current!.querySelectorAll<HTMLInputElement>(`[data-p=${step}] input`)]; const bad = mine.filter((el) => !el.checkValidity()); if (how === 'first') bad[0]?.reportValidity(); else bad.forEach((el) => el.reportValidity()); return !bad.length }
  return <main className="mx-auto max-w-lg p-4"><div ref={box}><GlassForm onSubmit={() => {}}><GlassStepper aria-label="Trip" steps={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value={step} onValueChange={setStep}><GlassStepperPanel value="a" data-p="a"><F n="name" e={e} /><F n="two" e={e} /></GlassStepperPanel><GlassStepperPanel value="b" data-p="b"><F n="three" e={e} /></GlassStepperPanel><div className="mt-6 flex gap-3"><GlassStepperPrevious /><GlassStepperNext onClick={check}>{step === 'a' ? 'Join' : 'Done'}</GlassStepperNext></div></GlassStepper></GlassForm></div></main>
}
export const step = () => <Steps how="first" />
export const stepErr = () => <Steps how="first" e />
export const toastFirst = () => { const f = useRef<HTMLDivElement>(null); return <main className="mx-auto max-w-lg p-4" ref={f as any}><GlassForm onSubmit={() => {}}><F n="name" /><F n="two" /><GlassFormSubmit onClick={() => { if (!f.current!.querySelector('form')!.checkValidity()) toast.error('Something is missing') }}>Join</GlassFormSubmit></GlassForm><GlassToaster /></main> }
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
/** The everyday form of it: the fields have their GlassFieldError, only the terms are not ticked, and the page says a word of its own on the press. */
export const terms = () => { const f = useRef<HTMLElement>(null); return <main className="mx-auto max-w-lg p-4" ref={f}><GlassForm onSubmit={() => {}}><F n="email" e /><GlassSelect label="Plan" name="plan" defaultValue="a" options={[{ value: 'a', label: 'A' }]} /><Checkbox label="I agree to the terms" name="agree" checked={false} required /><GlassFormSubmit onClick={() => { if (!f.current!.querySelector('form')!.checkValidity()) toast.error('Something is missing') }}>Join</GlassFormSubmit></GlassForm><GlassToaster /></main> }
