import { useState } from 'react'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { House } from './parts'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
export const Life = () => { const [items, set] = useState<any[]>(House), [on, show] = useState(true), [o, setO] = useState<any>({}); Object.assign(window as any, { set, show, setO, House }); return <div className="w-[760px]">{on && <GlassOrgChart aria-label="A" items={items} onValueChange={(v) => log('v', v)} onExpandedChange={(v) => log('e', v.join('+'))} {...o} />}<GlassOrgChart aria-label="B" items={items} /></div> }
export const Ctl = () => { const [v, set] = useState<string | null>('omar'), [e, setE] = useState<string[]>(['ana']); Object.assign(window as any, { setV: set, setE }); return <div className="w-[760px]"><GlassOrgChart aria-label="A" items={House} value={v} onValueChange={(x) => { log('v', x); set(x) }} expanded={e} onExpandedChange={(x) => { log('e', x.join('+')); setE(x) }} /></div> }
export const Glass = () => <div className="w-[520px] text-right text-3xl leading-loose italic rounded-3xl overflow-hidden"><GlassOrgChart aria-label="G" items={House} defaultValue="mateo" /></div>
