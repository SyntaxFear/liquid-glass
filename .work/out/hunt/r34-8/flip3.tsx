import { Component, Suspense, lazy, useState, type ReactNode } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
const Pin = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
export const Set = () => { const [f, set] = useState(true); const [items, go] = useState(['Tea', 'Milk', 'Bread', 'Eggs'].map((t) => ({ id: t, t }))); (window as any).items = items.map((i) => i.id).join()
  return <main className="p-6"><GlassFlipCard aria-label="Trip" flipped={f} onFlippedChange={set} className="w-96 p-5" front={<p>Lisbon</p>} back={<div className="flex flex-col gap-4 pt-10"><GlassField name="city"><GlassFieldLabel>City</GlassFieldLabel><GlassInput start={<Pin />} className="w-full" /></GlassField><GlassInput aria-label="Site" start="https://" className="w-full" /><GlassTextarea aria-label="Note" className="w-full" /><GlassSortableList aria-label="List" {...({ items, onItemsChange: go, renderItem: (i: any) => i.t, children: (i: any) => i.t } as any)} /></div>} /><output>{f ? 'back' : 'front'}</output></main> }
const all = (import.meta as any).glob('../../src/docs/demos/*.tsx')
const w = window as any
class Safe extends Component<{ children: ReactNode }, { e?: any }> { state = {} as any; static getDerivedStateFromError(e: any) { return { e } } render() { return this.state.e ? <i data-bad>{String(this.state.e)}</i> : this.props.children } }
const L: any = {}
export function Rig() { const [k, set] = useState(''); w.rig = set; w.kinds = Object.keys(all); w.flips ??= []
  const D = k ? (L[k] ??= lazy(async () => { const m: any = await all[k](); return { default: m.default ?? (() => null) } })) : null
  return <div className="p-4 text-neutral-900 dark:text-white">{D && <GlassFlipCard key={k} aria-label="Card" className="w-[760px] p-5" front={<div id="it"><Safe><Suspense fallback={null}><D /></Suspense></Safe></div>} back={<p>Back</p>} onFlippedChange={(f) => w.flips.push(f)} />}</div> }
