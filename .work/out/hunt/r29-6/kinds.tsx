import { useState } from 'react'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
const w = (typeof window === 'undefined' ? {} : window) as any; w.said = []
const say = (...a: any[]) => { w.said.push(a) }
const fruit = ['Apple', 'Quince', 'Pear', 'Plum'].map((l) => ({ value: l.toLowerCase(), label: l }))
const FIELDS: any = {
  input: () => <GlassInput aria-label="F" onChange={(e) => say(e.target.value)} />,
  otp: () => <GlassOtpInput aria-label="F" length={4} pattern="alphanumeric" onComplete={(c: string) => say(c)} {...({} as any)} />,
  number: () => <GlassNumberInput aria-label="F" defaultValue={1} min={0} max={500} onValueChange={(v: any) => say(v)} />,
  card: () => <GlassCardInput aria-label="F" onValueChange={(v) => say(v)} />,
  tags: () => <GlassTagsInput aria-label="F" onValueChange={(v: any) => say(v)} />,
  combo: () => <div className="h-72"><GlassCombobox aria-label="F" options={fruit} onValueChange={(v: any) => say(v)} /></div>,
  password: () => <GlassPasswordInput aria-label="F" onChange={(e) => say(e.target.value)} />,
  phone: () => <GlassPhoneInput aria-label="F" onValueChange={(v: any) => say(v)} />,
  masked: () => <GlassMaskedInput aria-label="F" mask="##/##" onValueChange={(v: any) => say(v)} />,
  area: () => <GlassTextarea aria-label="F" rows={3} onChange={(e) => say(e.target.value)} />,
  rich: () => <GlassRichTextEditor aria-label="F" onValueChange={(v: any) => say(v)} />,
  editable: () => <GlassEditableText label="F" defaultValue="Boat" onSave={(v: any) => say(v)} />,
}
const It = () => { const k = new URLSearchParams(location.search).get('d')!.split('/')[2]; const F = FIELDS[k]; return <><F /><GlassVirtualKeyboard className="w-full" /></> }
export const Page = () => <main className="grid gap-4 p-4"><It /></main>
export const InDialog = () => <main className="p-4"><GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><It /></GlassDialogContent></GlassDialog></main>
export const InSheet = () => <main className="p-4"><GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><div className="grid gap-4"><It /></div></GlassSheetBody></GlassSheetContent></GlassSheet></main>
// a check-in: name, then email, then done; each is another field
export const Steps = () => {
  const [at, setAt] = useState(0)
  const [all, setAll] = useState<string[]>([])
  const names = ['Name', 'Town']
  return <main className="grid gap-4 p-4"><p id="at">{at} {all.join('+')}</p>{at < 2 && <GlassForm key={at} onSubmit={() => { setAll([...all, (document.querySelector('form input') as HTMLInputElement).value]); setAt(at + 1) }}><GlassInput key={at} aria-label={names[at]} name="n" autoFocus required /></GlassForm>}<GlassVirtualKeyboard className="w-full" /></main>
}
// a controlled field that rewrites what is typed, chips that go out as Enter comes
export const Upper = () => { const [v, setV] = useState(''); const [c, setC] = useState<string[]>([]); return <main className="grid gap-4 p-4"><GlassInput aria-label="F" value={v} onChange={(e) => setV(e.target.value.toUpperCase().replace(/E/g, ''))} onKeyDown={(e) => { if (e.key === 'Enter' && v) { setC([...c, v]); setV('') } }} /><GlassChipGroup aria-label="Chips">{c.map((x) => <GlassChip key={x} value={x} onRemove={() => setC(c.filter((y) => y !== x))}>{x}</GlassChip>)}</GlassChipGroup><GlassVirtualKeyboard className="w-full" /></main> }
