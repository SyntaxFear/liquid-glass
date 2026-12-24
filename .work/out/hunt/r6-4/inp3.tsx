import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { Input } from '@ui-sdk/react/input'
const w = window as any
const F = ({ P, id }: any) => { const [q, setQ] = useState(''); return <div data-f={id}><P aria-label={id} value={q} onChange={(e: any) => setQ(e.target.value)} /><p>{q || '(none)'}</p></div> }
export default { all: () => <div className="flex flex-col gap-3">{Object.entries({ input: GlassInput, textarea: GlassTextarea, password: GlassPasswordInput, uisdk: Input }).map(([k, P]) => <F key={k} id={k} P={P} />)}</div> }
