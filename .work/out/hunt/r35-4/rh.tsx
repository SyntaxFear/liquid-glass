import { useState } from 'react'
import { PARTS } from './parts'
export function Hid() { const [on, set] = useState(false); (window as any).show = (v: any) => set(v); return <main className="p-4"><div style={on ? undefined : { display: 'none' }} className="w-80">{PARTS.radar}</div></main> }
export function Seen() { return <main className="p-4"><div className="w-80">{PARTS.radar}</div></main> }
export { Gl } from './gl'
