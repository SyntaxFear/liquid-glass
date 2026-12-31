import { useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import A from '@/docs/demos/glass-story-viewer-basic'
import B from '@/docs/demos/glass-story-viewer-reply'
const W = () => window as any
const pic = (c: string, t = '') => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="${c}" d="M0 0h720v1280H0z"/><text x="300" y="640" font-size="90">${t}</text></svg>`)}`
const P = [
  { id: 'ana', name: 'Ana', src: pic('#c00'), stories: [{ id: '1', src: pic('#fff', 'a1'), alt: 'A1', caption: 'Batumi, in the evening', when: '2h', seen: true }, { id: '2', src: pic('#ddd', 'a2'), alt: 'A2', duration: 1 }] },
  { id: 'none', name: 'None', stories: [] },
  { id: 'bo', name: 'Bo Longname Of The House', stories: [{ src: pic('#0a0', 'b1'), alt: 'B1', caption: 'x '.repeat(300), when: 'yesterday' }, { id: 'x', src: '/gone.jpg', alt: 'B2' }] },
  { id: 'cy', name: 'Cy', stories: [{ id: '1', src: pic('#00a', 'c1'), alt: 'C1' }] }]
export const Demos = () => <div className="flex flex-col gap-8"><A /><B /></div>
export function Story() { const [o, set] = useState<any>({}); W().set = (x: any) => set((a: any) => ({ ...a, ...x })); const L = (W().log ??= [])
  return <><button id="b">x</button><GlassStoryViewer key={o.k} id="s" data-k="1" people={P} className="w-60" onOpenChange={(v, d) => { L.push(`${v}:${d.reason}`); if (o.stop) d.cancel() }} onPersonChange={(i) => L.push('p ' + i)} onSeen={(s, p) => L.push(`seen ${p.id}/${s.alt}`)} {...o} /></> }
export const Words = () => <GlassStoryViewer people={P} defaultOpen defaultPerson="bo" duration={Infinity} actions={<GlassButton size="lg" className="w-full">Buy it</GlassButton>} />
export const Fn = () => <GlassStoryViewer people={P} defaultOpen duration={Infinity} actions={(p, s) => <GlassButton size="lg">{`${p.name} ${s.alt}`}</GlassButton>} />
