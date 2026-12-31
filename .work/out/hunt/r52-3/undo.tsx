import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassButton } from '@/components/liquid-glass/glass-button'
export function U() {
  const [a, setA] = useState('one\ntwo'), [b, setB] = useState('one\ntwo'), [c, setC] = useState('one\ntwo')
  return <div className="flex flex-col gap-3"><GlassCodeEditor aria-label="A" value={a} onValueChange={setA} /><textarea aria-label="B" value={b} onChange={(e) => setB(e.target.value)} /><GlassTextarea aria-label="C" value={c} onChange={(e) => setC(e.target.value)} />
    <GlassButton onClick={() => { setA('fresh'); setB('fresh'); setC('fresh') }}>As it was</GlassButton></div>
}
