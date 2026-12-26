import { useState } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassField, GlassFieldLabel, GlassFieldError, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
const w = window as any
const send = (e: any) => { e.preventDefault(); (w.sent ??= []).push([...new FormData(e.currentTarget).entries()].map(([a, b]) => a + '=' + b).join('&')) }
const O = [{ value: 'a', label: 'Aaa' }, { value: 'b', label: 'Bbb' }]
export const Form = () => <form onSubmit={send} className="flex w-80 flex-col gap-3"><Switch label="Sw" name="sw" /><Checkbox label="Ch" name="ch" /><button>Send</button></form>
export const Radio = () => { const [v, s] = useState(''); return <form onSubmit={send} className="flex w-80 flex-col gap-3">
  <GlassField name="r1" data-t="one"><GlassFieldLabel>Outer one</GlassFieldLabel><RadioGroup options={O} value={v} onChange={s} required /><GlassFieldError>one says no</GlassFieldError></GlassField>
  <GlassField name="r2" data-t="two"><GlassFieldLabel>Outer two</GlassFieldLabel><RadioGroup label={null} options={O} value="" required /><GlassFieldError>two says no</GlassFieldError></GlassField><button>Send</button></form> }
export const Num = () => { const [v, s] = useState<number | null>(100); return <GlassNumberInput aria-label="n" value={v} onValueChange={(x: any) => { s(x) }} step={50} /> }
export const Tags = () => <form onSubmit={send}><GlassField name="t"><GlassFieldLabel>T</GlassFieldLabel><GlassTagsInput defaultValue={['one']} validate={(t: string) => t === 'bad' ? 'Not that word' : true as any} /><GlassFieldError /></GlassField></form>
export const Files = () => <div className="flex flex-col gap-4"><GlassFileUpload /><GlassFileUpload multiple /><GlassFileUpload variant="button" /><GlassFileUpload variant="button" multiple /><GlassFileUpload variant="avatar" /></div>
export const Phone = () => { const [v, s] = useState(''); return <form onSubmit={send}><GlassField name="p"><GlassFieldLabel>P</GlassFieldLabel><GlassPhoneInput value={v} onValueChange={(x: string) => { w.heard = x; s(x) }} countries={['AM', 'GE']} defaultCountry="GE" /><GlassFieldError>phone no</GlassFieldError></GlassField><button>Send</button></form> }
