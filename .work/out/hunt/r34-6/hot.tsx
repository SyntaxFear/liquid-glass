import { createPopoverController } from '@ui-sdk/react/popover'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
export { default as Basic } from '@/docs/demos/glass-hotspot-basic'
export { default as List } from '@/docs/demos/glass-hotspot-list'
const src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="#2f6f8f" d="M0 0h1200v800H0z"/><path fill="#fdf6ea" d="M0 0h600v800H0z"/></svg>')}`
const w = () => (typeof window === 'undefined' ? {} : window) as any
export const Usage = () => (
<GlassHotspots aria-label="Parts of the boat">
  <img src={src} width={1200} height={800} alt="A sailing boat by the shore" className="h-auto w-full" />
  <GlassHotspot x={59} y={42} label="Sail">
    <GlassPopoverTitle>Sail</GlassPopoverTitle>
    <GlassPopoverDescription>Cotton, sewn by hand in Batumi.</GlassPopoverDescription>
  </GlassHotspot>
</GlassHotspots>
)
const Kids = () => <><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton.</GlassPopoverDescription></>
export const Sides = () => (
  <div className="px-40 py-40"><GlassHotspots aria-label="Picture" className="max-w-lg" id="box" data-x="1" ref={(e) => { w().boxRef = e?.tagName }} style={{ outline: '1px solid red' }}>
    <img src={src} width={1200} height={800} alt="" className="h-auto w-full" />
    {(['top', 'right', 'bottom', 'left'] as const).map((side, i) => <GlassHotspot key={side} x={20 + i * 20} y={50} label={side} side={side} align={i % 2 ? 'start' : 'end'} mark={side[0].toUpperCase()} cardClassName={i === 2 ? 'w-[600px]' : ''}><Kids /></GlassHotspot>)}
  </GlassHotspots></div>
)
const controller = typeof window === 'undefined' ? undefined : createPopoverController()
export const Kinds = () => {
  const [n, set] = useState(0)
  return <><GlassHotspots aria-label="Shop" className="max-w-lg">
    <img src={src} width={1200} height={800} alt="" className="h-auto w-full" />
    <GlassHotspot x={20} y={20} label="From anywhere" controller={controller}><Kids /></GlassHotspot>
    <GlassHotspot x={50} y={20} label="Counted" onClick={() => set((n) => n + 1)} ref={(e: any) => { w().ref = e?.tagName }} data-mine="1" title="hello" tint={0.6} surface="liquid" className="text-red-500"><Kids /></GlassHotspot>
    <GlassHotspot x={80} y={20} label="Buy lamp" pulse={false} onClick={() => set((n) => n + 10)} mark="€" />
    <GlassHotspot x={20} y={60} label="Off" disabled><Kids /></GlassHotspot>
    <GlassHotspot x={50} y={60} label="Lamp" side="right" cardClassName="w-72"><GlassPopoverTitle>Lamp</GlassPopoverTitle>
      <GlassSelect label="Colour" options={['Red', 'Green', 'Blue'].map((x) => ({ value: x, label: x }))} />
      <GlassInput aria-label="Note" /><GlassNumberInput aria-label="Count" defaultValue={1} /><GlassPopoverClose>Done</GlassPopoverClose></GlassHotspot>
    <GlassHotspot x={80} y={60} label="Next room" defaultOpen><Kids /></GlassHotspot>
  </GlassHotspots><p id="n">{n}</p><GlassButton onClick={() => controller?.open()}>open it</GlassButton></>
}
