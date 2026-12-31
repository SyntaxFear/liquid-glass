import { useRef, useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import Basic from '@/docs/demos/glass-virtual-keyboard-basic'
import Email from '@/docs/demos/glass-virtual-keyboard-email'
import Alphabet from '@/docs/demos/glass-virtual-keyboard-alphabet'
const W = window as any
export function Ends() {
  const [o, set] = useState<any>({}); W.set = set; const b = useRef<HTMLInputElement>(null); const box = useRef<HTMLDivElement>(null); W.box = box
  const [n, setN] = useState('')
  const { useTarget, ...p } = o
  return <form onSubmit={(e) => { e.preventDefault(); W.sent = (W.sent ?? 0) + 1 }} className="flex flex-col gap-3">
    <GlassInput aria-label="A" name="a" maxLength={12} inputMode="none" /><input aria-label="B" ref={b} type="email" value={n} onChange={(e) => setN(e.target.value)} /><input aria-label="N" type="number" /><textarea aria-label="T" /><div aria-label="E" contentEditable suppressContentEditableWarning role="textbox" />
    <GlassVirtualKeyboard ref={box} data-x="1" id="k" target={useTarget ? b : undefined} {...p} /><button>Go</button></form>
}
export const Usage = () => <div className="h-[1200px]"><GlassInput aria-label="Name" inputMode="none" />
<GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></div>
export const Demos = () => <div className="flex flex-col gap-6"><Basic /><Email /><Alphabet /><GlassVirtualKeyboard size="sm" layout="qwertz" extra={['@', '.com', 'ß', '€', '…']} className="h-80 max-w-md" /></div>
