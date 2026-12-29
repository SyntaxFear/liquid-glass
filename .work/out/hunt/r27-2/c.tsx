import { useState } from 'react'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
const s = <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="8" /></svg>
const ICONS = ['one', 'two', 'three'].map((name) => ({ name, icon: s }))
export function Err() {
  const [n, setN] = useState(0)
  return <form onSubmit={(e) => { e.preventDefault(); setN(n + 1) }} className="flex flex-col gap-3">
    <GlassField name="icon" data-f="icon"><GlassFieldLabel>Icon</GlassFieldLabel><GlassIconPicker icons={ICONS} required /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField>
    <GlassField name="sel" data-f="sel"><GlassFieldLabel>Sel</GlassFieldLabel><GlassSelect required placeholder="Pick" options={[{ value: 'a', label: 'Aaa' }, { value: 'b', label: 'Bbb' }]} /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField>
    <GlassField name="dur" data-f="dur"><GlassFieldLabel>Dur</GlassFieldLabel><GlassDurationPicker required /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField>
    <GlassField name="poll" data-f="poll"><GlassPoll required question="Where?" options={[{ value: 'a', label: 'Aaa', votes: 3 }, { value: 'b', label: 'Bbb', votes: 1 }]} /><GlassFieldError match="valueMissing">Take one.</GlassFieldError></GlassField>
    <button>send</button><output>{n}</output></form>
}
