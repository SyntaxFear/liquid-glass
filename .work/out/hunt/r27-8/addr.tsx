import { useEffect, useState, type FormEvent } from 'react'
import { GlassAddressInput, type GlassAddress } from '@/components/liquid-glass/glass-address-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
const w = window as any
const US = { US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }
const kept = { country: 'US', line1: '548 Market Street', city: 'San Francisco', region: 'CA', postalCode: '94104' }
/** Sent, then emptied for the next one. */
export const Next = () => {
  const [value, set] = useState<Partial<GlassAddress> | null>(null), [who, name] = useState(''), [n, count] = useState(0)
  return (
    <GlassForm onSubmit={() => { count((n) => n + 1); set(null); name('') }}>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={who} onValueChange={name} className="w-full" /><GlassFieldError /></GlassField>
      <GlassAddressInput legend="Address" name="ship" required value={value} onValueChange={set} countries={['US', 'FR']} />
      <GlassButton type="button" onClick={() => set(kept)}>Copy</GlassButton><GlassButton type="button" onClick={() => { set(null); name('') }}>Clear</GlassButton>
      <GlassFormSubmit>Save</GlassFormSubmit><output>{n}</output>
    </GlassForm>
  )
}
/** The kept address comes from a server; the form says whether something was changed. */
export const Dirty = () => {
  const [value, set] = useState<Partial<GlassAddress> | null>(null), [who, name] = useState(''), [dirty, is] = useState(false)
  useEffect(() => { const t = setTimeout(() => { set(kept); name('Ann') }, 300); return () => clearTimeout(t) }, [])
  useEffect(() => { const f = (e: Event) => { w.native = [...(w.native ?? []), `${e.type} ${(e.target as any).name || (e.target as any).tagName}`] }; const el = document.querySelector('form')!; el.addEventListener('input', f); el.addEventListener('change', f); return () => { el.removeEventListener('input', f); el.removeEventListener('change', f) } }, [])
  return (
    <GlassForm onChange={() => is(true)} onSubmit={() => {}}>
      <GlassField name="who"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={who} onValueChange={name} className="w-full" /></GlassField>
      <GlassAddressInput legend="Address" name="ship" required value={value} onValueChange={set} regions={US} countries={['US', 'FR']} />
      <GlassFormSubmit>Save</GlassFormSubmit><output data-dirty="">{String(dirty)}</output>
    </GlassForm>
  )
}
/** A code of yours in capitals. */
export const Upper = () => {
  const [value, set] = useState<Partial<GlassAddress>>({ country: 'GB' })
  return <GlassForm onChange={() => { w.changes = (w.changes ?? 0) + 1 }}><GlassAddressInput legend="Address" name="ship" required value={value} onValueChange={(v) => { w.said = (w.said ?? 0) + 1; set({ ...v, postalCode: v.postalCode.toUpperCase(), city: v.city.replace(/^./, (c) => c.toUpperCase()) }) }} /></GlassForm>
}
