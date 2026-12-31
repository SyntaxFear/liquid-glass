'use client'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
const N = ({ n = 'name' }) => <GlassField name={n}><GlassFieldLabel>{n}</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter it.</GlassFieldError></GlassField>
const S = <GlassSelect label="Delivery" name="speed" required placeholder="Choose" options={[{ value: 'a', label: 'A' }]} />
const R = <RadioGroup label="Plan" name="plan" value="" required options={[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]} />
const C = <Checkbox label="I agree" name="agree" checked={false} required />
const mk = (kids: any) => () => <main className="mx-auto max-w-md p-4"><GlassForm className="flex flex-col gap-6" onSubmit={() => {}}>{kids}<GlassFormSubmit>Join</GlassFormSubmit></GlassForm></main>
const nat = (kids: any) => () => <main className="mx-auto max-w-md p-4"><form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>{kids}<button>Join</button></form></main>
export const A = mk(<><N />{S}</>); export const B = mk(<><N />{R}</>); export const D = mk(<><N />{C}</>); export const E = mk(<><N /><N n="mail" /></>); export const An = nat(<><N />{S}</>); export const Dn = nat(<><N />{C}</>); export const Bn = nat(<><N />{R}</>)
export const AF = mk(<><N /><GlassField name="speed"><GlassFieldLabel>Delivery</GlassFieldLabel><GlassSelect required placeholder="Choose" options={[{ value: 'a', label: 'A' }]} /></GlassField></>)
export const CF = mk(<><N /><GlassField name="ok"><GlassFieldLabel>OK</GlassFieldLabel><Checkbox checked={false} required /></GlassField></>)
export const CN = mk(<>{C}<N /></>); export const En = mk(<><N />{C}{S}</>)
