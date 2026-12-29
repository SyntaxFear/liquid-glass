import { useEffect, useState } from 'react'
import { GlassConfetti, throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (k: string, v: unknown) => void (w[k] = [...(w[k] ?? []), v])
const useBusy = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 100); return () => clearInterval(t) }, []); return n }
export function Conf() {
  const n = useBusy(); const [on, set] = useState(false); const [there, st] = useState(true); w.on = set; w.there = st; w.throwConfetti = throwConfetti
  return <div style={{ padding: 200 }}>{there && <GlassConfetti active={on} colors={['red', `hsl(${n} 50% 50%)`]} onEnd={() => log('end', 1)}><GlassButton>Send</GlassButton></GlassConfetti>}</div>
}
export function Head() {
  useBusy(); const [d, set] = useState<any>({ title: '' }); w.head = set; const [n, sn] = useState(0)
  return <main style={{ padding: '0 16px' }}><GlassPageHeader title={d.title} description={d.description} back={<GlassPageHeaderBack href="#x">Trips and journeys of the whole last year</GlassPageHeaderBack>} actions={<><GlassSoftButton size="lg" onClick={() => sn(n + 1)}>Share {n}</GlassSoftButton><GlassSoftButton size="lg" variant="solid">Book</GlassSoftButton></>}><button>chip</button></GlassPageHeader>{d.title && Array.from({ length: 60 }, (_, i) => <p key={i} id={'p' + i}>line {i}</p>)}</main>
}
export function Trans() {
  useBusy(); const [v, set] = useState<string[]>(['o3', 'gone']); const [n, sn] = useState(200); w.n = sn; w.v = set
  return <><output data-v="">{v.join()}</output><GlassTransferList aria-label="T" filterable name="t" options={Array.from({ length: n }, (_, i) => ({ value: 'o' + i, label: i === 5 ? 'İstanbul Straße' : 'Option ' + i, disabled: i === 7, group: undefined }))} value={v} onValueChange={(x) => { log('val', x); setTimeout(() => set(x), w.late ?? 0) }} /></>
}
export const TransNarrow = () => <div style={{ width: 240 }}><GlassTransferList aria-label="T" fromLabel="Verfügbare Mitarbeiterinnen und Mitarbeiter" toLabel="Ausgewählt" options={[{ value: 'a', label: 'Rechtsschutzversicherungsgesellschaftenüberweisung', description: 'これは日本語のとても長い名前のステップです' }, { value: 'b', label: 'B' }]} defaultValue={['b']} /></div>
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="160"><rect width="90" height="160" fill="${c}"/></svg>`)}`
export function Story() {
  useBusy(); const [p, sp] = useState<string | undefined>(undefined); const [n, sn] = useState(3); w.n = sn; const [seen, ss] = useState<string[]>([]); w.sp = sp
  return <GlassStoryViewer duration={w.secs ?? 30} people={['ana', 'bo', 'cy', 'none'].map((id) => ({ id, name: id === 'bo' ? 'Bo Rechtsschutzversicherungsgesellschaft' : id, src: id === 'bo' ? undefined : pic('gray'), stories: id === 'none' ? [] : ['teal', 'navy', 'maroon'].slice(0, n).map((c, i) => ({ id: id + i, src: id === 'bo' && i === 1 ? '/nope.jpg' : pic(c), alt: `${id} ${c}`, when: `${i}h`, seen: seen.includes(id + i), caption: i === 0 ? 'A long caption. '.repeat(60) : undefined })) }))} onSeen={(s, x) => { log('seen', s.id); ss((a) => [...a, s.id!]) }} onOpenChange={(o, d) => log('open_', [o, d?.reason])} onPersonChange={(x) => log('person', x)} actions={(who) => <form className="flex-1" onSubmit={(e) => { e.preventDefault(); log('reply', who.id) }}><GlassInput aria-label="Reply" className="w-full" /></form>} />
}
