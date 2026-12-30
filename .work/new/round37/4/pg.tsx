import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
const Plan = () => <svg viewBox="0 0 1200 800" className="block h-auto w-full rounded-3xl bg-[#e4ebf2]" />
const boat = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 180 120"><path fill="#f9cba0" d="M0 0h180v120H0z"/></svg>')}`
/** The page's own code from the docs, as the last thing on a page. */
export const Spots = () => (
  <div className="flex flex-col gap-4"><h1 className="text-2xl font-semibold">The boat</h1>{Array.from({ length: 12 }, (_, i) => <p key={i}>She was built in Batumi in 1961 and has crossed the sea more often than anybody has counted, with fish and with guests.</p>)}
    <GlassHotspots aria-label="Parts of the boat">
      <img src={boat} width={1200} height={800} alt="A small sailing boat" className="h-auto w-full rounded-3xl" />
      <GlassHotspot x={20} y={42} label="Sail"><GlassPopoverTitle>Sail</GlassPopoverTitle><GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription></GlassHotspot>
      <GlassHotspot x={81} y={25} label="Weather"><GlassPopoverTitle>Weather</GlassPopoverTitle><GlassPopoverDescription>Best from May to September, in the last two hours of light.</GlassPopoverDescription></GlassHotspot>
    </GlassHotspots>
    <div className="flex justify-between">
      <GlassPopover><GlassPopoverTrigger>One</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Popover</GlassPopoverTitle></GlassPopoverContent></GlassPopover>
      <GlassPopover><GlassPopoverTrigger>Two</GlassPopoverTrigger><GlassPopoverContent sideOffset={8}><GlassPopoverTitle>Popover</GlassPopoverTitle></GlassPopoverContent></GlassPopover>
    </div>
  </div>
)
