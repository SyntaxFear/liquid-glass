import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

/** A flat picture where you would have a photo. */
const boat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 180 120"><path fill="#f9cba0" d="M0 0h180v120H0z"/><path fill="#fbe0c3" d="M0 40h180v34H0z"/><circle cx="146" cy="30" r="10" fill="#fff4d2"/><path fill="#b0607a" d="m0 74 26-26 18 14 26-30 30 34 20-18 24 20 36-22v32H0z"/><path fill="#2f6f8f" d="M0 74h180v46H0z"/><path fill="#4487a5" d="M0 82h180v2H0zm0 14h180v2H0zm0 13h180v2H0z"/><path fill="#5a3a22" d="M87 14h2v74h-2z"/><path fill="#fdf6ea" d="M91 16v62h34C122 52 110 30 91 16z"/><path fill="#e9dcc6" d="M85 24v54H62c2-24 11-42 23-54z"/><path fill="#c8402f" d="m88 8 14 4-14 4z"/><path fill="#7d2f20" d="M52 84h76c-5 12-11 16-18 16H68c-8 0-13-6-16-16z"/><path fill="#fff" d="M52 84h76l-2 4H53z"/></svg>')}`

// Press a point: what is there comes up beside it. The rings stop where one has looked.
export default function Demo() {
  return (
    <GlassHotspots aria-label="Parts of the boat" className="max-w-xl">
      <img src={boat} width={1200} height={800} alt="A small sailing boat before the mountains" className="h-auto w-full rounded-3xl" />
      <GlassHotspot x={59} y={42} label="Sail">
        <GlassPopoverTitle>Sail</GlassPopoverTitle>
        <GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription>
      </GlassHotspot>
      <GlassHotspot x={43} y={78} label="Hull">
        <GlassPopoverTitle>Hull</GlassPopoverTitle>
        <GlassPopoverDescription>Oak on an iron keel, painted every spring.</GlassPopoverDescription>
      </GlassHotspot>
      <GlassHotspot x={81} y={25} label="Weather">
        <GlassPopoverTitle>Weather</GlassPopoverTitle>
        <GlassPopoverDescription>Best from May to September, in the last two hours of light.</GlassPopoverDescription>
      </GlassHotspot>
    </GlassHotspots>
  )
}
