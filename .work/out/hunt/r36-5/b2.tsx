import { useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { people as P } from './hand'
const log = (...a: any[]) => ((window as any).log ??= []).push(a)
export const Story = () => {
  const [ps, setPs] = useState<any[]>(P), [here, setHere] = useState(true)
  ;(window as any).S = { setPs, setHere, P }
  return <main className="p-6">{here && <><GlassStoryViewer people={ps} duration={Infinity} onOpenChange={(o, d) => log('open', o, d?.reason)} onSeen={(s) => { log('seen', s.id) }} onPersonChange={(x) => log('person', x)} /><hr className="my-6" /><GlassStoryViewer people={ps} /></>}</main>
}
export const Kept = () => {
  const [open, setOpen] = useState(false), [ps, setPs] = useState<any[]>(P)
  return <main className="p-6"><button onClick={() => setOpen(true)}>Look</button><GlassStoryViewer row={false} open={open} onOpenChange={(o) => { log('open', o); setOpen(o) }} people={ps} duration={Infinity} onSeen={(s, who) => setPs((l) => l.map((q) => q.id === who.id ? { ...q, stories: q.stories.map((t: any) => t.id === s.id ? { ...t, seen: true } : t) } : q))} /></main>
}
