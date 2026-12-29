import { useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
type P = { id: number; x: number; y: number }
const Make = ({ pop }: { pop?: boolean }) => { const [pts, set] = useState<P[]>([]), [open, setOpen] = useState<number | null>(null)
  const pin = (e: any) => { const r = e.currentTarget.getBoundingClientRect(), id = pts.length + 1; set([...pts, { id, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }]); setOpen(id); (window as any).l = [...((window as any).l ?? []), `pin ${id}`] }
  const on = (p: P) => (o: boolean, d: any) => { (window as any).l.push(`${p.id} ${o} ${d?.reason}`); setOpen((n) => (o ? p.id : n === p.id ? null : n)) }
  return <main className="p-4"><output>{String(open)}/{pts.length}</output><GlassHotspots className="max-w-xl"><img alt="Plan" id="plan" onClick={pin} className="h-96 w-full bg-[#a9d6e5]" src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" />{pts.map((p) => pop ? <div key={p.id} className="absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}><GlassPopover open={open === p.id} onOpenChange={on(p) as any}><GlassPopoverTrigger>{`N${p.id}`}</GlassPopoverTrigger><GlassPopoverContent aria-label={`N${p.id}`}><input aria-label="Text" /></GlassPopoverContent></GlassPopover></div> : <GlassHotspot key={p.id} x={p.x} y={p.y} label={`N${p.id}`} open={open === p.id} onOpenChange={on(p) as any}><input aria-label="Text" /></GlassHotspot>)}</GlassHotspots></main> }
export const Spot = () => <Make />
export const Pop = () => <Make pop />
