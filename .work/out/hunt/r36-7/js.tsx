import { useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { Data } from './parts'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
export const Life = () => { const [d, set] = useState<any>(Data), [on, show] = useState(true), [e, setE] = useState<string[]>([]); Object.assign(window as any, { setD: set, show, setE, Data }); return <div className="grid w-[800px] grid-cols-2 items-start gap-4">{on && <GlassJsonViewer aria-label="A" search="Search" data={d} onExpandedChange={(x) => log('e', x.join('+'))} />}<GlassJsonViewer aria-label="B" data={d} expanded={e} onExpandedChange={(x) => { log('b', x.join('+')); setE(x) }} /></div> }
export const Glass = () => <div className="w-96 text-right text-2xl leading-loose tracking-widest italic"><GlassJsonViewer title="order.json" defaultExpanded={3} data={{ ...Data, 名前: '田中', عربي: 'محمد علي', big: Array.from({ length: 200 }, (_, i) => i) }} /></div>
