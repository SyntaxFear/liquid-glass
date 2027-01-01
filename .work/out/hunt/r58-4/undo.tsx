import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
export function App() { const [t, s] = useState(''), [u, v] = useState(''), [w, x] = useState(''); return <div className="flex flex-col gap-4 p-6"><textarea id="plain" /><textarea id="react" value={t} onChange={(e) => s(e.target.value)} /><div id="kit"><GlassTextarea aria-label="k" value={w} onValueChange={x} /></div><div id="own"><GlassCodeEditor aria-label="o" value={u} onValueChange={v} /></div><div id="free"><GlassCodeEditor aria-label="f" /></div></div> }
