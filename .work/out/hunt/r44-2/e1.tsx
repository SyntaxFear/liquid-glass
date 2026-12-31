import { lazy, Suspense, useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { useLate } from '/home/user/liquid-glass/.work/out/hunt/r44-2/late'
export { TransferOwn } from '/home/user/liquid-glass/.work/out/hunt/r44-2/b1'
export const Editor = () => { const [v, set] = useLate('const a = 1\n'); return <div className="max-w-xl"><GlassCodeEditor lang="ts" title="a.ts" value={v} onValueChange={set} /></div> }
export const Long = () => { const [v, set] = useLate(Array.from({ length: 800 }, (_, i) => `export const row${i} = { id: ${i}, name: "Row ${i}", done: (${i} % 2) === 0 }`).join('\n')); return <div className="max-w-xl"><GlassCodeEditor lang="ts" value={v} onValueChange={set} maxRows={12} /></div> }
export const Lazy = () => { const [C] = useState(() => lazy(async () => { await new Promise((r) => setTimeout(r, 400)); return { default: GlassCodeEditor } })); return <Suspense fallback="…"><div className="max-w-xl"><C lang="ts" defaultValue={'f("😀", (a) => {\n  return a\n})'} /></div></Suspense> }
