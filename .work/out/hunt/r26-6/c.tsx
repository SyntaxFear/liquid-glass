import { useState } from 'react'
import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const names: Record<string, string> = { f1: 'Clients', f2: 'Internal', f11: 'Alder & Sons', f12: 'Harbour Museum', f121: 'Contracts', f122: 'Photos' }
const inside: Record<string, string[]> = { f1: ['f11', 'f12'], f12: ['f121', 'f122'] }
const folder = (id: string): GlassCascaderOption => ({ value: id, label: names[id], children: inside[id] && [] })
/** A document that is edited: its folder was saved by its ids, and what is in a folder is fetched. */
const Edit = ({ fail = false, saved = ['f1', 'f12', 'f122'] as string[] | null }) => {
  const [v, setV] = useState(saved)
  const [calls, setCalls] = useState(0)
  return <main className="p-4"><GlassField className="w-96"><GlassFieldLabel>Folder</GlassFieldLabel><GlassCascader anyLevel options={['f1', 'f2'].map(folder)} loadChildren={async ({ value }) => { setCalls((n) => n + 1); await new Promise((r) => setTimeout(r, 200)); if (fail) throw new Error('no'); return inside[value].map(folder) }} value={v} onValueChange={(n) => setV(n)} className="w-full" /></GlassField><p id="v">{JSON.stringify(v)}</p><p id="calls">{calls}</p></main>
}
export function Kept() { return <Edit /> }
export function Down() { return <Edit fail /> }
export function None() { return <Edit saved={null} /> }
