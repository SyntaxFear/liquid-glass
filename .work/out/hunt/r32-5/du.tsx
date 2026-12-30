import { useState } from 'react'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassToggleGroup } from '@/components/liquid-glass/glass-toggle-group'
const M = 60000
const KIND = { roast: { units: ['hours', 'minutes'], value: 150 * M }, egg: { units: ['minutes', 'seconds'], value: 5 * M } } as const
export const Timer = () => { const [kind, setKind] = useState<'roast' | 'egg'>('roast'); const [ms, set] = useState<number>(KIND.roast.value)
  const go = (k: 'roast' | 'egg') => { setKind(k); set(KIND[k].value) }
  return <div className="p-6"><button onClick={() => go('egg')}>Egg</button> <button onClick={() => go('roast')}>Roast</button><p data-v="">{ms}</p><GlassDurationPicker aria-label="Cook for" intro={false} units={KIND[kind].units as any} value={ms} onValueChange={set} /></div> }
export const Limits = () => { const [long, set] = useState(true); const [ms, v] = useState<number>(49 * 60 * M); return <div className="p-6"><button onClick={() => { set(false); v(60 * M) }}>Short</button><p data-v="">{ms}</p><GlassDurationPicker aria-label="Stay" intro={false} max={long ? 72 * 60 * M : undefined} value={ms} onValueChange={v} /></div> }
