import { useRef, useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassVirtualKeyboard, type GlassVirtualKeyboardProps } from '@/components/liquid-glass/glass-virtual-keyboard'
export { default as Basic } from '@/docs/demos/glass-virtual-keyboard-basic'
export { default as Email } from '@/docs/demos/glass-virtual-keyboard-email'
export { default as Alphabet } from '@/docs/demos/glass-virtual-keyboard-alphabet'
const w = () => (typeof window === 'undefined' ? {} : window) as any
export const Usage = () => <><GlassInput aria-label="Name" inputMode="none" />
<GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" /></>
export const Any = () => { const [p, set] = useState<any>({}); w().setP = set; const t = useRef<HTMLInputElement>(null), { box, aim, ...rest } = p; return <><GlassInput aria-label="Name" maxLength={8} /><GlassInput aria-label="Aim" ref={t as any} /><div style={{ width: box }}><GlassVirtualKeyboard key={JSON.stringify(p)} id="kb" {...(rest as GlassVirtualKeyboardProps)} target={aim ? t : undefined} /></div></> }
export const Fields = () => { const [s, set] = useState(''); return <div className="grid w-96 gap-2"><GlassNumberInput aria-label="number" /><GlassTagsInput aria-label="tags" /><GlassMaskedInput aria-label="mask" mask="##/##" /><GlassInput aria-label="mine" value={s} onChange={(e: any) => set(e.target.value.toUpperCase())} /><GlassTextarea aria-label="area" /><GlassInput aria-label="password" type="password" /><GlassCodeEditor aria-label="code" /><GlassVirtualKeyboard /></div> }
// h-80 bg
