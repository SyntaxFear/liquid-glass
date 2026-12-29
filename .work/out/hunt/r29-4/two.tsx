import { useState } from 'react'
import List from '@/docs/demos/glass-hotspot-list'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
export { List }
const use = () => { const [n, set] = useState(1), [open, setOpen] = useState<number | null>(null); return { ids: Array.from({ length: n }, (_, i) => i), open, setOpen, add: () => { set(n + 1); setOpen(n) } } }
export const Spots = () => { const s = use(); return <main className="p-4"><button id="add" onClick={s.add}>add</button><output>{String(s.open)}</output><GlassHotspots className="max-w-xl"><div className="h-96 bg-[#a9d6e5]" />{s.ids.map((i) => <GlassHotspot key={i} x={15 + i * 22} y={30} label={`Note ${i}`} open={s.open === i} onOpenChange={(o) => s.setOpen((n) => (o ? i : n === i ? null : n))}><input aria-label="Text" /></GlassHotspot>)}</GlassHotspots></main> }
export const Pops = () => { const s = use(); return <main className="p-4"><button id="add" onClick={s.add}>add</button><output>{String(s.open)}</output><div className="flex gap-3">{s.ids.map((i) => <GlassPopover key={i} open={s.open === i} onOpenChange={(o) => s.setOpen((n) => (o ? i : n === i ? null : n))}><GlassPopoverTrigger>{`Note ${i}`}</GlassPopoverTrigger><GlassPopoverContent aria-label={`Note ${i}`}><input aria-label="Text" /></GlassPopoverContent></GlassPopover>)}</div></main> }
