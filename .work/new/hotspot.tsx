import { useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassHotspot, GlassHotspots, type GlassHotspotProps } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopoverClose, GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const told = (name: string) => (open: boolean, d: { reason: string }) => say(name, open ? 'open' : 'close', d.reason)
const src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><path fill="#2f6f8f" d="M0 0h600v400H0z"/><path fill="#fdf6ea" d="M0 0h300v400H0z"/></svg>')}`
const Box = ({ children }: { children?: ReactNode }) => (
  <GlassHotspots aria-label="Picture" className="max-w-lg">
    <img src={src} width={600} height={400} alt="Two colours" className="h-auto w-full" />
    {children}
  </GlassHotspots>
)
const Words = ({ of }: { of: string }) => (
  <>
    <GlassPopoverTitle>{of}</GlassPopoverTitle>
    <GlassPopoverDescription>What there is to say.</GlassPopoverDescription>
  </>
)
const P = ({ label, ...rest }: GlassHotspotProps) => (
  <GlassHotspot label={label} onOpenChange={told(label)} {...rest}>
    <Words of={label} />
  </GlassHotspot>
)

export const Basic = () => (
  <Box>
    <P x={25} y={30} label="Left" />
    <P x={75} y={60} label="Right" />
  </Box>
)
export const Empty = () => <Box />
export const Many = () => (
  <Box>
    {Array.from({ length: 40 }, (_, i) => (
      <P key={i} x={6 + (i % 8) * 12.5} y={10 + Math.floor(i / 8) * 20} label={`Point ${i + 1}`} mark={i + 1} />
    ))}
  </Box>
)
export const Long = () => (
  <Box>
    <GlassHotspot x={50} y={50} label="Donaudampfschifffahrtsgesellschaftskapitaen">
      <GlassPopoverTitle>Donaudampfschifffahrtsgesellschaftskapitaen</GlassPopoverTitle>
      {Array.from({ length: 30 }, (_, i) => (
        <p key={i}>Line {i} of a long story about it.</p>
      ))}
    </GlassHotspot>
  </Box>
)
export const Edges = () => (
  <Box>
    <P x={0} y={0} label="Corner" />
    <P x={140} y={-20} label="Out" />
    <P x={100} y={100} label="End" />
    <P x={NaN} y={undefined as never} label="None" />
  </Box>
)
export const Moving = () => {
  const [x, set] = useState(20)
  w().to = set
  return (
    <Box>
      <P x={x} y={40} label="Goes" />
    </Box>
  )
}
/** Yours to keep, with a parent that says yes, no, or yes later. */
const Kept = ({ answer }: { answer: 'yes' | 'no' | 'late' }) => {
  const [open, set] = useState(false)
  w().set = set
  return (
    <Box>
      <P x={50} y={40} label="Kept" open={open} onOpenChange={(is, d) => (told('Kept')(is, d), answer === 'yes' ? set(is) : answer === 'late' && void setTimeout(() => set(is), 80))} />
    </Box>
  )
}
export const Yours = () => <Kept answer="yes" />
export const Refusing = () => <Kept answer="no" />
export const Late = () => <Kept answer="late" />
export const Open = () => (
  <Box>
    <P x={50} y={40} label="Open" defaultOpen />
  </Box>
)
export const Kinds = () => (
  <Box>
    <GlassHotspot x={20} y={20} label="Buy" onClick={() => say('buy')} />
    <P x={50} y={20} label="Off" disabled />
    <P x={20} y={60} label="Red" material="tinted" className="bg-[rgb(1,2,3)]" />
    <P x={80} y={20} label="Held" id="held" data-mine="1" ref={(el) => void (w().held = el?.getAttribute('aria-label'))} mark="A" />
    <GlassHotspot x={50} y={80} label="Closes" cardClassName="w-48" side="top">
      <GlassPopoverTitle>Closes</GlassPopoverTitle>
      <GlassPopoverClose>Done</GlassPopoverClose>
    </GlassHotspot>
  </Box>
)
export const InForm = () => (
  <form onSubmit={(e) => (e.preventDefault(), say('submit'))}>
    <Box>
      <P x={50} y={40} label="Field" />
      <GlassHotspot x={20} y={40} label="Buy" onClick={() => say('buy')} />
    </Box>
  </form>
)
export const InDialog = () => (
  <GlassDialog>
    <GlassDialogTrigger asChild>
      <GlassButton>Dialog</GlassButton>
    </GlassDialogTrigger>
    <GlassDialogContent>
      <GlassDialogTitle>Outer</GlassDialogTitle>
      <Box>
        <P x={50} y={40} label="Inner" />
      </Box>
    </GlassDialogContent>
  </GlassDialog>
)
export const Down = () => (
  <div className="w-full pb-[1200px]">
    <Box>
      <P x={50} y={40} label="Scrolls" />
    </Box>
  </div>
)
