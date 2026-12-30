// (Tailwind reads the repair's classes here: rounded-t-[inherit] rounded-b-[inherit] rounded-s-[inherit] rounded-e-[inherit])
import { GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassVirtualList } from '@/components/liquid-glass/glass-virtual-list'
const rows = Array.from({ length: 40 }, (_, i) => ({ id: i, name: `Oar ${i + 1}` }))
export function Lists() {
  return <div className="flex gap-6 p-4 text-neutral-900 dark:text-white"><GlassVirtualList edges="blur" aria-label="Oars" items={rows} className="h-64 w-56">{(r) => <GlassItem title={r.name} />}</GlassVirtualList>
    <GlassPanel className="w-56"><GlassScrollArea edges="blur" className="h-64 rounded-[inherit]">{rows.map((r) => <p key={r.id} className="px-4 py-2">{r.name}</p>)}</GlassScrollArea></GlassPanel>
    <GlassPanel className="h-40 w-64"><GlassScrollArea orientation="horizontal" edges="blur" className="h-40 rounded-[inherit]">{rows.map((r) => <p key={r.id} className="px-4 py-14">{r.name}</p>)}</GlassScrollArea></GlassPanel></div>
}
