import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
const W = () => window as any
const log = (...a: any[]) => void (W().log = [...(W().log ?? []), a.join(':')])
const A = 'const a = 1\nconst b = 2\nif (a) {\n  go(b)\n}'
export const Files = () => { const [files, set] = useState<Record<string, string>>({ 'a.ts': A, 'b.css': '.x {\n  color: red;\n}' }), [at, go] = useState('a.ts'), [k, setK] = useState(false); Object.assign(window as any, { go, set, setK }); return <><GlassCodeEditor key={k ? at : 'one'} title={at} lang={at.split('.')[1]} value={files[at]} onValueChange={(v) => { log('v'); set((f) => ({ ...f, [at]: v })) }} /><output>{JSON.stringify(files)}</output></> }
export const Own = () => { const [on, set] = useState(true), [pr, setP] = useState([{ line: 2, message: 'b is not used' }, { line: 4, message: 'go is not known' }]); Object.assign(window as any, { on: set, setP }); return <form onSubmit={(e) => { e.preventDefault(); log('sent', JSON.stringify([...new FormData(e.currentTarget).entries()])) }}>{on && <GlassCodeEditor name="code" aria-label="Own" lang="ts" defaultValue={A} problems={pr} onValueChange={(v) => { W().v = v; log('v') }} />}<GlassCodeEditor name="two" aria-label="Two" lang="ts" defaultValue={A} problems={pr} maxRows={4} /><button type="reset">Reset</button><button>Send</button></form> }
