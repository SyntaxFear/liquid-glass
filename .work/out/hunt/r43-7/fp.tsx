import { useRef, useState } from 'react'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (name: string) => (...v: unknown[]) => void (w[name] = [...(w[name] ?? []), v])
const pic = (i: number, n: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="hsl(${(i / n) * 360} 60% 55%)"/><text x="200" y="180" font-size="90" text-anchor="middle" fill="#fff">${i}</text></svg>`)}`
const round = (n: number) => Array.from({ length: n }, (_, i) => pic(i, n))
const sets: Record<number, string[]> = { 0: [], 1: round(1), 8: round(8), 24: round(24), 36: round(36) }
export const View = () => { const [o, set] = useState<any>({}); const [n, sn] = useState(24); w.set = set; w.n = sn; const ref = useRef<any>(null); w.ref = ref
  return <GlassViewer360 ref={ref} id="v" data-k="z" className="w-72" alt="Pictures" images={sets[n]} onValueChange={log('val')} onValueCommit={log('com')} {...o} /> }
export const ViewOwn = () => { const [v, set] = useState(350); w.go = set; return <GlassViewer360 className="w-72" alt="Pictures" images={sets[36]} value={v} onValueChange={(x) => { log('val')(x); set(x) }} onValueCommit={log('com')} /> }
export const ViewAuto = () => <GlassViewer360 className="w-72" alt="Pictures" images={sets[24]} autoPlay duration={2} onValueChange={log('val')} playLabel="Los" pauseLabel="Halt" label="Drehen" />
export const ViewVar = () => <div className="grid grid-cols-2 gap-3"><GlassViewer360 alt="a" images={sets[24]} ratio="16/9" fit="cover" defaultValue={90} /><GlassViewer360 alt="b" images={sets[24]} ratio={1.5} ring={false} reverse defaultValue={90} /><GlassViewer360 alt="c" images={sets[24]} disabled defaultValue={180} /><GlassPanel className="p-3"><GlassViewer360 alt="d" images={sets[24]} className="h-60" defaultValue={300} /></GlassPanel></div>
const answers = [{ value: 'lake', label: 'At the lake', votes: 20, icon: <Glyph name="search" /> }, { value: 'park', label: 'In the park', votes: 13 }, { value: 'home', label: 'At home', votes: 0, disabled: true }]
export const Vote = () => { const [o, set] = useState<any>({}); w.set = set; const ref = useRef<any>(null); w.ref = ref
  return <form onSubmit={(e) => { e.preventDefault(); log('sent')([...new FormData(e.currentTarget)]) }}><GlassPoll key={String(!!o.multiple)} ref={ref} id="p" data-k="z" question="Where shall we meet?" options={answers} onValueChange={log('val')} name="v" {...o} votesLabel={o.lab ? (n) => `${n} Stimmen` : undefined} /><button>Send</button><button type="reset">Reset</button></form> }
export const VoteVar = () => <div className="flex flex-col gap-3"><GlassPoll question="Where shall we meet?" options={answers} defaultValue="lake" note="2 days left" /><GlassPoll multiple question="Which days?" options={answers} voters={25} defaultValue={['lake', 'park']} results="always" /><GlassPoll ended question="It is over" options={answers} defaultValue="park" /><GlassPoll disabled question="Not for you" options={answers} results="ended" /></div>
