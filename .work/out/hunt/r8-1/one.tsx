import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassChoiceCardGroup, GlassChoiceCard } from '@/components/liquid-glass/glass-choice-card'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w: any = typeof window === 'undefined' ? {} : window
const O = [{ value: 'a', label: 'Ann' }, { value: 'b', label: 'Bob' }]
const X = { 'aria-label': 'f' } as any
const F: Record<string, [any, (v: any, s: any) => any]> = {
  input: ['x1', (v, s) => <GlassInput {...X} value={v} onValueChange={s} />],
  textarea: ['x1', (v, s) => <GlassTextarea {...X} value={v} onValueChange={s} />],
  password: ['x1', (v, s) => <GlassPasswordInput {...X} value={v} onValueChange={s} />],
  phone: ['+995555123456', (v, s) => <GlassPhoneInput {...X} value={v} onValueChange={s} />],
  otp: ['12', (v, s) => <GlassOtpInput {...X} value={v} onValueChange={s} />],
  prompt: ['x1', (v, s) => <GlassPromptInput {...X} onSend={() => {}} value={v} onValueChange={s} />],
  rich: ['x1', (v, s) => <GlassRichTextEditor {...X} value={v} onValueChange={s} />],
  tags: [['x1'], (v, s) => <GlassTagsInput {...X} value={v} onValueChange={s} />],
  multi: [['a'], (v, s) => <GlassMultiSelect {...X} options={O} value={v} onValueChange={s} />],
  listboxm: [['a'], (v, s) => <GlassListbox {...X} multiple options={O} value={v} onValueChange={s} />],
  toggles: [['a'], (v, s) => <GlassToggleGroup {...X} multiple value={v} onValueChange={s}><GlassToggleGroupItem value="a">A</GlassToggleGroupItem><GlassToggleGroupItem value="b">B</GlassToggleGroupItem></GlassToggleGroup>],
  choices: [['a'], (v, s) => <GlassChoiceCardGroup {...X} multiple value={v} onValueChange={s}><GlassChoiceCard value="a" title="A" {...({} as any)}>A</GlassChoiceCard><GlassChoiceCard value="b" title="B" {...({} as any)}>B</GlassChoiceCard></GlassChoiceCardGroup>],
  upload: [[], (v, s) => <GlassFileUpload {...X} value={v} onValueChange={s} />],
  group: ['x1', (v, s) => <GlassInputGroup><GlassInputGroupInput {...X} value={v} onValueChange={s} /></GlassInputGroup>],
  grouparea: ['x1', (v, s) => <GlassInputGroup><GlassInputGroupTextarea {...X} value={v} onValueChange={s} /></GlassInputGroup>],
  editable: ['x1', (v, s) => <GlassEditableText {...X} label="f" value={v} onValueChange={s} />],
  number: [4, (v, s) => <GlassNumberInput {...X} value={v} onValueChange={s} />],
  color: ['#ff0000', (v, s) => <GlassColorPicker {...X} label="f" value={v} onValueChange={s} />],
  time: ['10:00', (v, s) => <GlassTimePicker {...X} value={v} onValueChange={s} />],
}
const out: any = {}
for (const k in F) {
  out['nul-' + k] = () => { const [v, s] = useState<any>(null); w.put = s; w.full = F[k][0]; w.v = v; return <div className="grid w-80">{F[k][1](v, s)}</div> }
  out['un-' + k] = () => { const [, s] = useState(0); w.again = () => s((n) => n + 1); return <div className="grid w-80">{F[k][1](undefined, (v: any) => (w.v = v))}</div> }
}
out.zero = () => { const [v, s] = useState<any>(0); return <GlassInput {...X} value={v} onValueChange={s} inputMode="numeric" /> }
// messages
out['err-browser'] = () => <form className="grid w-80 gap-5" onSubmit={(e) => e.preventDefault()}><GlassField><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput required name="m" className="w-full" /><GlassFieldError /></GlassField><p id="below">Below</p><GlassButton type="submit">Send</GlassButton></form>
out['err-two'] = () => <form className="grid w-80 gap-5" onSubmit={(e) => e.preventDefault()}><GlassField><GlassFieldLabel>Mail</GlassFieldLabel><GlassInput required type="email" name="m" className="w-full" /><GlassFieldError match="valueMissing">Write it.</GlassFieldError><GlassFieldError match="typeMismatch">Not a mail address.</GlassFieldError></GlassField><p id="below">Below</p><GlassButton type="submit">Send</GlassButton></form>
out['err-own'] = () => { const [e, s] = useState<any>(undefined); w.err = s; return <div className="grid w-80 gap-5"><GlassField invalid={!!e}><GlassFieldLabel>Tax</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldError>{e}</GlassFieldError></GlassField><p id="below">Below</p></div> }
export default out
