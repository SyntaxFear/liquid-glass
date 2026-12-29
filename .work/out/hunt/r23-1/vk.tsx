import { useState } from 'react'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (v: unknown) => void (w[n] = [...(w[n] ?? []), v])
const X: any = { GlassMaskedInput, GlassCardInput, GlassOtpInput, GlassNumberInput, GlassPhoneInput, GlassTagsInput, GlassPromptInput, GlassTextarea, GlassInput, GlassSearch, GlassPasswordInput, GlassRichTextEditor, GlassCountryPicker, GlassAddressInput, GlassTimePicker, GlassDatePicker, GlassEditableText, GlassCodeEditor }
const props: any = { GlassMaskedInput: { mask: '##/##' }, GlassCardInput: {}, GlassOtpInput: { length: 4 }, GlassPhoneInput: { defaultCountry: 'US' }, GlassPromptInput: { onSubmit: log('sent'), onSend: log('sent') }, GlassSearch: { items: [{ value: 'a', label: '1200' }] }, GlassDatePicker: { today: '2026-10-10' }, GlassEditableText: { defaultValue: 'x' } }
export const All = () => { const [k, set] = useState('GlassInput'); w.kind = set; const C = X[k]; return <div className="flex w-full flex-col gap-4"><div id="f"><C key={k} aria-label="It" {...props[k]} onValueChange={log(k)} /></div><div style={{ height: 300 }} /><GlassVirtualKeyboard /></div> }
/** A till's form: Next field by the last key, the keyboard in a dialog. */
export const Kinds = () => <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><input id="email" name="email" type="email" /><input id="tel" type="tel" name="tel" /><input id="num" type="number" name="num" /><input id="max" maxLength={3} name="max" /><input id="url" type="url" name="url" /><textarea id="ta" name="ta" /><GlassVirtualKeyboard extra={['@', '.']} /><button>Send</button></form>
