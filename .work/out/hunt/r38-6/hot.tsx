import { useState } from 'react'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
const src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="#f6b38b" d="M0 0h1200v800H0z"/><path fill="#2f6f8f" d="M0 480h1200v320H0z"/></svg>')}`
const words = <><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription></>
export const Right = () => <GlassHotspots aria-label="The boat"><img src={src} width={1200} height={800} alt="" className="w-full" /><GlassHotspot x={42} y={30} label="Sail" side="right" defaultOpen>{words}</GlassHotspot></GlassHotspots>
export const Left = () => <GlassHotspots aria-label="The boat"><img src={src} width={1200} height={800} alt="" className="w-full" /><GlassHotspot x={50} y={30} label="Sail" side="left" defaultOpen>{words}</GlassHotspot></GlassHotspots>
export const Kept = () => { const [open, set] = useState(true); return <GlassHotspots aria-label="The boat"><img src={src} width={1200} height={800} alt="" className="w-full" /><GlassHotspot x={42} y={30} label="Sail" side="right" open={open} onOpenChange={set}>{words}</GlassHotspot></GlassHotspots> }
export const Bottom = () => <GlassHotspots aria-label="The boat"><img src={src} width={1200} height={800} alt="" className="w-full" /><GlassHotspot x={42} y={30} label="Sail" defaultOpen>{words}</GlassHotspot></GlassHotspots>
export const Shut = () => <GlassHotspots aria-label="The boat"><img src={src} width={1200} height={800} alt="" className="w-full" /><GlassHotspot x={42} y={30} label="Sail" side="right">{words}</GlassHotspot></GlassHotspots>
