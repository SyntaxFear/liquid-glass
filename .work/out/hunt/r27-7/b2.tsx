import { useState } from 'react'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import CField from '@/docs/demos/glass-calculator-field'
const w = globalThis as any; w.log = []
export const Calc = () => { const [v, set] = useState<number | null>(0), [r, setR] = useState<string[]>([])
  return <div className="flex flex-wrap items-start gap-6"><div><GlassCalculator aria-label="own" onResult={(n, s) => setR((a) => [...a, `${s} = ${n}`])} /><ol id="tape">{r.map((x, i) => <li key={i}>{x}</li>)}</ol></div>
    <div><GlassCalculator aria-label="cents" size="sm" value={v} onValueChange={(n) => set(n === null ? null : Math.round(n * 100) / 100)} /><p id="v">{String(v)}</p></div><GlassNumberKeypad onKeyPress={() => {}} {...({} as any)} /><CField /></div> }
export const Masks = () => { const [d, setD] = useState(''), [sent, setSent] = useState('')
  const M = (id: string, mask: any, p: any = {}) => <GlassField key={id} name={id}><GlassFieldLabel>{id}</GlassFieldLabel><GlassMaskedInput id={id} mask={mask} className="w-72" onValueChange={(v, x) => { w.log.push([id, v, x.text, x.complete]) }} {...p} /><GlassFieldError /></GlassField>
  return <form className="grid grid-cols-3 gap-5" onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget).entries()])) }}>
    {M('num', '####-####')}{M('plate', '@@-### @@', { uppercase: true, required: true })}{M('zip', ['#####', '#####-####'])}{M('serial', 'SN-####-####')}{M('month', '##/####', { placeholder: 'MM/YYYY' })}{M('mac', 'hh:hh:hh:hh:hh:hh', { tokens: { h: /[0-9a-f]/i }, uppercase: true })}
    {M('own', '##-#######', { value: d, onValueChange: setD })}{M('phone', '+1 (###) ###-####')}{M('iban', '@@## #### #### #### #### ##', { uppercase: true })}{M('time', '##:##', { literals: true, defaultValue: '09:30' })}
    <GlassField name="plain"><GlassFieldLabel>plain</GlassFieldLabel><GlassInput className="w-72" placeholder="Plain" /></GlassField><GlassField name="tel"><GlassFieldLabel>tel</GlassFieldLabel><GlassPhoneInput className="w-72" /></GlassField>
    <div className="col-span-3 flex gap-3"><GlassButton type="submit">Send</GlassButton><GlassButton type="reset">Reset</GlassButton><button type="button" id="set" onClick={() => setD('123456789')}>set</button><p id="sent">{sent}</p></div></form> }
import { GlassCard } from '@/components/liquid-glass/glass-card'
export const Phone = () => { const [v, set] = useState('AB1'); return <div className="flex flex-col gap-4"><GlassCalculator className="w-full" size="lg" /><GlassCard className="p-4"><GlassMaskedInput aria-label="m" mask="@@-### @@" uppercase value={v} onValueChange={(x) => setTimeout(() => set(x), 80)} className="w-full" /></GlassCard><GlassMaskedInput aria-label="n" mask="###-###-###" className="w-full" /><GlassInput defaultValue="Plain" className="w-full" /></div> }
