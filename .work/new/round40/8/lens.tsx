import { useState } from 'react'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const o = ['One', 'Second', 'Third one', 'Last'].map((x) => ({ value: x, label: x }))
const T = () => { const [v, set] = useState('One'); return <GlassTabs aria-label="T" options={o} value={v} onValueChange={set} /> }
export const Scaled = () => <div className="space-y-20 p-6">{[0.75, 1, 1.25].map((s) => <div key={s} data-s={s} className="w-fit origin-top-left" style={{ transform: `scale(${s})` }}><T /></div>)}</div>
