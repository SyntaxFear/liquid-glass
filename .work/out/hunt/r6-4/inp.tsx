import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const w = window as any
w.log = []
const One = () => { const [q, setQ] = useState(''); return <div><GlassInput aria-label="F" value={q} onChange={(e: any) => { w.log.push('ch:' + e.target.value); setQ(e.target.value) }} /><p>{q || '(none)'}</p></div> }
const Two = () => { const [q, setQ] = useState(''); return <div><GlassInput aria-label="F" value={q} onValueChange={(v: any) => { w.log.push('vc:' + v); setQ(v) }} /><p>{q || '(none)'}</p></div> }
const Plain = () => { const [q, setQ] = useState(''); return <div><input aria-label="F" value={q} onChange={(e) => { w.log.push('ch:' + e.target.value); setQ(e.target.value) }} /><p>{q || '(none)'}</p></div> }
export default { one: One, two: Two, plain: Plain }
