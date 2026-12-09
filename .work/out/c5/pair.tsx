import { useState } from 'react'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
const all: any = { pair: () => { const [m, set] = useState<any[]>([[1, 'Ana'], [2, 'Ana'], [3, 'Ana'], [4, 'Kofi'], [5, 'Kofi']]); (window as any).set = set
  return <div className="w-full max-w-md">{m.map(([id, name]) => <GlassMessage key={id} data-id={id} name={name} time="8:0">{'Message ' + id}</GlassMessage>)}</div> } }
export default all
