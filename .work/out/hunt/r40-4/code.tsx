import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
const many = Array.from({ length: 40 }, (_, i) => `const row${i + 1} = ${i + 1}${i % 7 === 6 ? ' // ' + 'a long remark '.repeat(10) : ''}`).join('\n')
export const Ends = () => { const [v, set] = useState(many); return <div className="flex flex-col gap-4 p-4">
  <GlassCodeEditor aria-label="long" id="long" rows={6} maxRows={10} title="a.ts" lang="ts" value={v} onValueChange={set} problems={[{ line: 1, message: 'first' }, { line: 40, message: 'last' }, { line: 99, message: 'past' }]} />
  <GlassCodeEditor aria-label="none" id="none" lang="ts" />
  <GlassCodeEditor aria-label="wrap" id="wrap" wrap maxRows={6} lang="ts" defaultValue={many} className="max-w-md mx-auto h-48" />
  <GlassCodeEditor aria-label="one" id="one" rows={1} maxRows={1} lineNumbers={false} lang="json" defaultValue="{}" className="w-full max-w-sm" />
</div> }
