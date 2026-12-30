import { useState } from 'react'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
export const Life = () => { const [v, set] = useState<number | null>(12), [on, show] = useState(true), [loc, setLoc] = useState('en'); Object.assign(window as any, { setV: set, show, setLoc }); return <div className="flex gap-4" onClick={() => log('card')}>{on && <GlassCalculator labels={{ calculator: 'A' }} locale={loc} onValueChange={(n) => log('a', n)} onResult={(n, s) => log('r', n, s)} />}<GlassCalculator labels={{ calculator: 'B' }} value={v} onValueChange={(n) => { log('b', n); set(n) }} /></div> }
export const Glass = () => <div className="flex gap-4 p-4 text-3xl italic tracking-widest leading-loose whitespace-pre"><GlassCalculator defaultValue={1234567.891} /><div className="scale-75"><GlassCalculator size="sm" /></div></div>
export const Page = () => { const [l, set] = useState(false); return <div className="p-8"><button onClick={() => set(true)}>Lock page</button><GlassLockScreen locked={l} onLockedChange={set} check={(c) => c === '1234'} /></div> }
