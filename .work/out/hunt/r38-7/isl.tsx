import { useState } from 'react'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = window as any
export const Isl = () => { const [s, set] = useState<any>({ ids: ['timer', 'song'], t: '8 min', expanded: null }); w.put = (x: any) => set((a: any) => ({ ...a, ...x }))
  return <main className="flex h-96 flex-col items-center gap-60 p-6"><GlassDynamicIsland expanded={s.expanded} onExpandedChange={(expanded) => set((a: any) => ({ ...a, expanded }))} activities={s.ids.map((id: string) => ({ id, label: id, leading: <Glyph name="check" />, trailing: id === 'timer' ? s.t : 'Side B', content: <><GlassPopoverTitle>{id}</GlassPopoverTitle><GlassPopoverDescription>{s.long ? 'Ready in a very long time indeed, for the water does not boil yet and nobody is there. '.repeat(s.long) : `Ready in ${s.t}.`}</GlassPopoverDescription><GlassSoftButton size="lg">Stop</GlassSoftButton></> }))} /><GlassInput defaultValue="A field" className="w-60" /></main> }
