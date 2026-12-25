import { useState } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const w: any = typeof window === 'undefined' ? {} : window
export default { sw: () => { const [on, s] = useState(false); return <div className="p-10"><Switch label="Airplane mode" checked={on} onChange={(v) => { (w.log ??= []).push(v); s(v) }} /></div> } } as any
