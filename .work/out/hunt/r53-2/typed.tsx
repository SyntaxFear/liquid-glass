import { useState } from 'react'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
const w = globalThis as any
export function Typed() { const [v, set] = useState<number | null>(3600000 + 5 * 60000); return <div className="p-10"><GlassDurationPicker aria-label="Cook for" value={v} onValueChange={(n) => { w.now = n / 60000; set(n) }} /></div> }
