import { useState } from 'react'
import { createPopoverController } from '@ui-sdk/react/popover'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import A1 from '@/docs/demos/glass-hotspot-basic'
import A2 from '@/docs/demos/glass-hotspot-list'
const W = window as any
const log = (...a: any[]) => (W.log ??= []).push(JSON.stringify(a))
const c = createPopoverController(); W.c = c
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#7aa9c9"/><path d="M0 400L300 150 520 380 700 220 900 420V600H0z" fill="#35604a"/></svg>')}`
const Img = () => <img src={pic} width={900} height={600} alt="Hills" className="h-auto w-full rounded-3xl" />
const text = <><GlassPopoverTitle>Title</GlassPopoverTitle><GlassPopoverDescription>Some words about it, over two lines or so.</GlassPopoverDescription></>
export const wide = "w-[31rem]"
export const Demos = () => <main className="flex flex-col items-center gap-10 p-4"><A1 /><A2 /></main>
export const Spot = () => { const [p, set] = useState<any>({}); W.set = (x: any) => set((o: any) => ({ ...o, ...x })); const { k, box, ...r } = p
  return <main className="p-10"><button onClick={() => c.open()}>far</button><GlassHotspots id="box" aria-label="Hills" className={box ?? 'max-w-xl'}><Img /><GlassHotspot key={k} x={50} y={50} label="Peak" onOpenChange={(o, d) => log(o, d.reason)} onClick={() => log('click')} {...r}>{'children' in r ? r.children : text}</GlassHotspot></GlassHotspots></main> }
export const Pics = () => <main className="p-4"><GlassHotspots aria-label="Hills" className="mx-auto max-w-3xl"><Img />
  <GlassHotspot x={20} y={20} label="a" mark="A" /><GlassHotspot x={40} y={20} label="b" material="tinted" className="bg-[#ff383c] text-white" mark={3} /><GlassHotspot x={60} y={20} label="c" surface="liquid" /><GlassHotspot x={80} y={20} label="d" disabled /><GlassHotspot x={0} y={100} label="e" surface="frosted" /><GlassHotspot x={100} y={0} label="f" tint="rgba(0,120,255,.5)" />
  <GlassHotspot x={50} y={45} label="Open" defaultOpen side="right" align="start" cardClassName="w-72">{text}</GlassHotspot></GlassHotspots></main>
