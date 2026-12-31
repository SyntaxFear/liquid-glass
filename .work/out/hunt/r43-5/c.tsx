import { useState } from 'react'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import Basic from '@/docs/demos/glass-org-chart-basic'
import Folded from '@/docs/demos/glass-org-chart-folded'
const W = window as any
const log = (k: string) => (a: any) => { (W[k] ??= []).push(a) }
const items: GlassOrgItem[] = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
  { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'k1', label: 'Kai', disabled: true }, { value: 'k2', label: 'Kim', src: '/favicon.svg' }] },
  { value: 'lena', label: 'Lena Vogt', description: 'Garden' },
  { value: 'free', label: 'A free post', icon: <svg viewBox="0 0 24 24" width="16"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" /></svg> },
] }, { value: 'zoe', label: 'Zoe', children: [{ value: 'z1', label: 'Zed' }] }]
export function Ends() {
  const [o, set] = useState<any>({}); W.set = set
  return <GlassOrgChart id="v" data-x="1" aria-label="The house" items={items} onValueChange={log('value')} onExpandedChange={log('exp')} {...o} />
}
export function Held() {
  const [v, setV] = useState<string | null>('k2'); const [e, setE] = useState<string[]>(['ana'])
  return <div className="flex flex-col gap-6"><GlassOrgChart aria-label="Held" items={items} value={v} onValueChange={setV} expanded={e} onExpandedChange={setE} /><output>{String(v)}|{e.join()}</output><button onClick={() => setE(['ana', 'mateo'])}>open</button><button onClick={() => setV(null)}>none</button></div>
}
export const Demos = () => <div className="flex flex-col gap-10"><Basic /><Folded /><GlassOrgChart aria-label="x" items={items} defaultValue="k2" className="max-w-2xl" /></div>
