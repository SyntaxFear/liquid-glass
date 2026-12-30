import { useEffect, useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBookingSlots } from '@/components/liquid-glass/glass-booking-slots'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log = []
const say = (n: string) => (x: any) => { w.log.push([n, x?.id ?? x, Math.round(performance.now())]) }
export const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><rect width="90" height="160" fill="${c}"/></svg>`)}`
const people = () => ['Ana', 'Ben'].map((name, i) => ({ id: name, name, stories: [1, 2].map((k) => ({ id: name + k, src: pic(['navy', 'olive', 'maroon'][(i + k) % 3]), alt: 'pic ' + k })) }))
export function Ticks() {
  const [, set] = useState(0), [tick, setTick] = useState(0), [here, setHere] = useState(true)
  useEffect(() => { w.tick = setTick; w.here = setHere }, [])
  useEffect(() => { if (tick) { const t = setInterval(() => set((x) => x + 1), tick); return () => clearInterval(t) } }, [tick])
  return <main style={{ height: 3000 }}><button id="out">out</button>{here && <GlassStoryViewer people={people()} duration={1.5} onSeen={say('seen')} onOpenChange={say('open')} actions={() => <input aria-label="reply" />} />}</main>
}
/** Opened out of a dialog of the page's, which goes with it */
export function InDialog() {
  const [open, setOpen] = useState(false); useEffect(() => { w.dlg = setOpen }, [])
  return <main style={{ height: 3000 }}><button id="out">out</button><GlassDialog open={open} onOpenChange={setOpen}><GlassDialogTrigger>Profile</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Ana</GlassDialogTitle><GlassStoryViewer people={people()} duration={Infinity} onOpenChange={say('open')} /></GlassDialogContent></GlassDialog></main>
}
export function PadPop() {
  const [v, set] = useState({ x: 10, y: 10 })
  return <main style={{ height: 3000 }}><button id="out">out</button><GlassPopover><GlassPopoverTrigger>Pan</GlassPopoverTrigger><GlassPopoverContent><GlassXYPad value={v} onValueChange={(x) => { say('change')(x); set(x) }} onValueCommit={say('commit')} /></GlassPopoverContent></GlassPopover></main>
}
export function Book() {
  const [slots, set] = useState<any>(['2027-01-05T09:00', '2027-01-05T10:00', '2027-03-05T10:00']); const [k, setK] = useState<any>({})
  useEffect(() => { w.slots = set; w.more = setK }, [])
  return <main style={{ height: 3000 }}><button id="out">out</button><GlassBookingSlots slots={slots} onValueChange={say('book')} {...k} /></main>
}
