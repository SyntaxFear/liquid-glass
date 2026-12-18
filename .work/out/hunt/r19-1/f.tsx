import { useRef, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
const w = window as any, own = new URLSearchParams(location.search).get('at') === 'own'
const cities = ['Oslo', 'Rome', 'Paris', 'Porto'].map((x) => ({ value: x.toLowerCase(), label: x }))
const load = async (q: string) => { await new Promise((r) => setTimeout(r, 400)); return cities.filter((c) => c.label.toLowerCase().includes(q.toLowerCase())) }
const read = (f: HTMLFormElement) => [...new FormData(f)].filter(([, v]) => !(v instanceof File) || v.name).map(([, v]) => v instanceof File ? v.name : String(v)).join('|')
/** One form each: what is sent, what the state of the page's own code was then, and what the form heard as `change`. */
function F({ k, C, first, ...p }: any) {
  const [v, set] = useState(first), form = useRef<HTMLFormElement>(null), log = (w.log ??= {})[k] ??= { sent: [], heard: [], done: [] }
  const mine = own && first !== undefined
  return <form ref={form} data-k={k} className="flex items-start gap-3" onChange={(e) => log.heard.push(read(e.currentTarget))} onReset={() => log.sent.push('reset')} onSubmit={(e) => { e.preventDefault(); log.sent.push(read(e.currentTarget) + (mine ? ' state ' + JSON.stringify(v) : '')) }}>
    <C name="x" aria-label={k} className="w-72" {...(mine ? { value: v } : first === undefined ? {} : { defaultValue: first })} onValueChange={(n: any) => { set(n); (log.val ??= []).push(n) }} {...(k.startsWith('otp') ? { onComplete: () => { log.done.push(read(form.current!)); if (k === 'otpgo') form.current!.requestSubmit() } } : {})} {...p} />
    <GlassButton type="submit">Save</GlassButton><button type="reset">Reset</button></form>
}
export function Forms() { return <main className="grid min-h-dvh grid-cols-2 gap-6 bg-stage p-6 text-neutral-900 dark:text-white">
  <F k="tags" C={GlassTagsInput} first={['one']} /><F k="tagsug" C={GlassTagsInput} first={['one']} suggestions={['harbour', 'night']} />
  <F k="combo" C={GlassCombobox} first={null} options={cities} /><F k="comboold" C={GlassCombobox} first="oslo" options={cities} />
  <F k="comboown" C={GlassCombobox} first={null} options={cities} allowCustom /><F k="comboload" C={GlassCombobox} first={null} loadOptions={load} />
  <F k="multi" C={GlassMultiSelect} first={['oslo']} options={cities} /><F k="multiload" C={GlassMultiSelect} first={[]} loadOptions={load} />
  <F k="otp" C={GlassOtpInput} first="" length={4} className="" /><F k="otpgo" C={GlassOtpInput} first="" length={4} className="" />
  <F k="date" C={GlassDatePicker} first={null} /><F k="dateold" C={GlassDatePicker} first="2027-03-04" />
  <F k="datetime" C={GlassDatePicker} first={null} withTime /><F k="range" C={GlassDateRangePicker} first={null} />
  <F k="rangeold" C={GlassDateRangePicker} first={['2027-03-04', '2027-03-08']} />
  <F k="edit" C={GlassEditableText} first="Old" /><F k="editslow" C={GlassEditableText} first="Old" onSave={() => new Promise((r) => setTimeout(r, 800))} />
  <F k="file" C={GlassFileUpload} size="sm" multiple /><F k="fileone" C={GlassFileUpload} size="sm" /><F k="fileup" C={GlassFileUpload} size="sm" multiple upload={() => new Promise((r) => setTimeout(r, 1500))} />
</main> }
