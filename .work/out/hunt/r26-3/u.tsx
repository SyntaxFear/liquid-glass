import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
export const All = () => { const [a, setA] = useState(''); const [b, setB] = useState(''); return <div><textarea aria-label="controlled" value={a} onChange={(e) => setA(e.target.value)} /><textarea aria-label="own" /><GlassInput aria-label="area" value={b} onValueChange={setB} /></div> }
