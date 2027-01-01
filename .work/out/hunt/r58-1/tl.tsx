import { useState } from 'react'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const W: any = window
export function Tl() { const [v, set] = useState<string[]>([]); return <div className="p-4"><GlassTransferList aria-label="Crew" options={['Ada', 'Bo', 'Cem', 'Dora', 'Emil', 'Fay'].map((n) => ({ value: n, label: n }))} value={v} onValueChange={(x) => { (W.heard ??= []).push(x); set(x) }} /></div> }
