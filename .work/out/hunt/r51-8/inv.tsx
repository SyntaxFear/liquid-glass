'use client'
import { useRef, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
const N = ({ n = 'name' }) => <GlassField name={n}><GlassFieldLabel>{n}</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Enter it.</GlassFieldError></GlassField>
const P = ({ n = 'name' }) => <GlassField name={n}><GlassFieldLabel>{n}</GlassFieldLabel><GlassInput required className="w-full" /></GlassField>
const B = ({ n = 'bare' }) => <GlassInput name={n} aria-label={n} required className="w-full" />
const S = <GlassSelect label="Delivery" name="speed" required placeholder="Choose" options={[{ value: 'a', label: 'A' }]} />
const C = <Checkbox label="I agree" name="agree" checked={false} required />
const Shell = ({ kids, how }: any) => {
  const [n, set] = useState(0)
  const go = (e: any) => { const f = e.currentTarget.form as HTMLFormElement
    if (how === 'idiom') { if (!f.checkValidity()) f.reportValidity(); else set(n + 1) }
    if (how === 'report') f.reportValidity()
    if (how === 'send') f.requestSubmit() }
  return <main className="mx-auto max-w-md p-4"><GlassForm className="flex flex-col gap-6" onSubmit={() => set(n + 1)}>{kids}{how ? <GlassButton type="button" onClick={go}>Join</GlassButton> : <GlassFormSubmit>Join</GlassFormSubmit>}</GlassForm><p>sent {n}</p></main>
}
const mk = (kids: any, how?: string) => () => <Shell kids={kids} how={how} />
export const idiomField = mk(<><N /><N n="two" /></>, 'idiom')
export const idiomPlain = mk(<><P /><P n="two" /></>, 'idiom')
export const idiomBare = mk(<><B n="name" /><B n="two" /></>, 'idiom')
export const idiomBareOne = mk(<><B n="name" /></>, 'idiom')
export const idiomSelect = mk(<>{S}</>, 'idiom')
export const reportBare = mk(<><B n="name" /><B n="two" /></>, 'report')
export const sendBare = mk(<><B n="name" /><B n="two" /></>, 'send')
export const plain = mk(<><P /><P n="two" /></>)
export const bareThenField = mk(<><B n="name" /><N n="two" /></>)
export const fieldThenBare = mk(<><N /><B n="two" /></>)
export const plainThenField = mk(<><P /><N n="two" /></>)
export const pwThenField = mk(<><GlassPasswordInput name="name" aria-label="pw" required className="w-full" /><N n="two" /></>)
export const checkThenField = mk(<>{C}<N n="two" /></>)
const Acc = ({ kids }: any) => <GlassAccordion defaultValue={['z']}><GlassAccordionItem value="a"><GlassAccordionTrigger>More</GlassAccordionTrigger><GlassAccordionContent>{kids}</GlassAccordionContent></GlassAccordionItem></GlassAccordion>
export const accField = mk(<><Acc kids={<N n="hid" />} /><N /></>)
export const accBare = mk(<><Acc kids={<B n="hid" />} /><B n="name" /></>)
export const hiddenBare = mk(<><div className="hidden"><B n="hid" /></div><B n="name" /></>)
export const hiddenField = mk(<><div className="hidden"><N n="hid" /></div><N /></>)
export const hiddenPlain = mk(<><div className="hidden"><P n="hid" /></div><P /></>)
export const hiddenBareField = mk(<><div hidden><B n="hid" /></div><N /></>)
export const dlg = () => { const [n, set] = useState(0); return <main className="p-4"><GlassForm onSubmit={() => {}}><B n="outer" /><GlassDialog><GlassDialogTrigger><GlassButton type="button">Open</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>New</GlassDialogTitle><GlassForm onSubmit={() => set(n + 1)}><N /><N n="two" /><GlassFormSubmit>Join</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog></GlassForm></main> }
