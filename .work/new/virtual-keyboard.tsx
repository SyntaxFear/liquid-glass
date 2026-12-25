import { useRef, useState } from 'react'

import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'

const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (v: unknown) => void (w[name] = [...(w[name] ?? []), v])

export const Basic = () => (
  <div className="grid w-full max-w-160 gap-4">
    <GlassInput aria-label="Name" inputMode="none" onValueChange={log('said')} />
    <GlassVirtualKeyboard className="w-full" />
  </div>
)
export const Many = () => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
    {(['sm', 'md', 'lg'] as const).map((size) => (
      <GlassVirtualKeyboard key={size} size={size} aria-label={size} extra={size === 'sm' ? ['@', '.com'] : []} layout={size === 'lg' ? 'qwertz' : size === 'sm' ? 'azerty' : 'qwerty'} />
    ))}
  </div>
)
export const Area = () => (
  <div className="grid gap-4">
    <GlassTextarea aria-label="Text" defaultValue="one two" />
    <div id="edit" contentEditable suppressContentEditableWarning className="min-h-10">rich</div>
    <GlassInput aria-label="Short" maxLength={3} />
    <GlassInput aria-label="Mail" type="email" />
    <GlassMaskedInput aria-label="Plate" mask="@@-##" uppercase />
    <GlassTagsInput aria-label="Tags" />
    <GlassInput aria-label="Read" readOnly value="fixed" />
    <GlassVirtualKeyboard listen />
  </div>
)
export const InForm = () => (
  <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}>
    <GlassField name="who"><GlassFieldLabel>Who</GlassFieldLabel><GlassInput required /></GlassField>
    <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassInput onKeyDown={(e) => { log('downs')(e.key); if (e.key === 'x') e.preventDefault() }} /></GlassField>
    <button>Save</button>
    <GlassVirtualKeyboard size="sm" />
  </form>
)
export const Refusing = () => {
  const [v, set] = useState('ab')
  return <><GlassInput aria-label="No x" value={v} onValueChange={(next) => { if (!next.includes('x')) set(next) }} /><GlassVirtualKeyboard /></>
}
/** (GlassInput with such a parent loses letters of a real keyboard too: React puts the old text back. Masked Input keeps its own.) */
export const Late = () => {
  const [v, set] = useState('')
  return <><GlassMaskedInput aria-label="Late" mask="@@@@@" value={v} onValueChange={(next) => setTimeout(() => set(next), 80)} /><GlassVirtualKeyboard /></>
}
export const Target = () => {
  const to = useRef<HTMLInputElement>(null)
  const [off, set] = useState(false)
  w.off = set
  return <><input aria-label="Other" /><input ref={to} aria-label="Named" id="named" /><GlassVirtualKeyboard target={to} disabled={off} /></>
}
export const Georgian = () => (
  <><GlassInput aria-label="Name" /><GlassVirtualKeyboard layout={{ rows: ['ქწერტყუიოპ', 'ასდფგჰჯკლ', 'ზხცვბნმ'], shifted: ['ქჭეღთყუიოპ', 'აშდფგჰჟკლ', 'ძხჩვბნმ'] }} labels={{ keyboard: 'Georgian', space: 'ქართული' }} /></>
)
export const Own = () => <><GlassInput aria-label="Name" /><GlassVirtualKeyboard id="mine" data-x="1" className="h-72 w-full rounded-none" /></>
const FRUIT = ['Apple', 'Apricot', 'Banana', 'Bandana'].map((label) => ({ value: label.toLowerCase(), label }))
/** Beside whatever opens: a press on a key is none outside of it. */
export const Lists = () => (
  <div className="grid gap-4">
    <GlassCombobox aria-label="One" options={FRUIT} onValueChange={log('one')} />
    <GlassMultiSelect aria-label="Many" options={FRUIT} onValueChange={log('many')} />
    <p id="away">Away</p>
    <GlassPopover><GlassPopoverTrigger>Rename</GlassPopoverTrigger><GlassPopoverContent aria-label="Rename"><GlassInput aria-label="New name" /></GlassPopoverContent></GlassPopover>
    <div className="h-60" />
    <GlassVirtualKeyboard className="fixed! inset-x-0 bottom-0 mx-auto" size="sm" />
  </div>
)
/** The line of the page. */
export const Page = () => (<><GlassInput aria-label="Name" inputMode="none" /><GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></>)
export const Extras = () => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
    <GlassInput aria-label="Name" />
    {[['@'], ['@', '.com'], ['www.', '.com', '.org'], ['@', '.com', '.org', '-'], ['ä', 'ö', 'ü', 'ß', 'é'], ['1', '2', '3', '4', '5', '6', '7']].map((extra, i) => <GlassVirtualKeyboard key={i} className={i % 2 ? 'w-80' : 'w-full'} extra={extra} />)}
  </div>
)
export const Accents = () => (<><GlassInput aria-label="Name" /><GlassVirtualKeyboard layout="azerty" /><GlassVirtualKeyboard layout="qwertz" id="de" /></>)
export const Aside = () => (<><input type="number" aria-label="Count" step="any" /><div id="edit" contentEditable suppressContentEditableWarning className="min-h-10">rich</div><GlassVirtualKeyboard /></>)
/** On a phone, in a grid whose column is as wide as what stands in it. */
export const InGrid = () => (<div className="grid gap-4"><GlassInput aria-label="Name" inputMode="none" /><GlassVirtualKeyboard /></div>)
