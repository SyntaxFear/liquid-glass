import { useState } from 'react'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassIconPicker, GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { ICONS } from './kit'
const W = window as any; W.log = []; const log = (...a: any[]) => W.log.push(a)
export const Keys = () => <div className="grid gap-4"><GlassNumberKeypad maxLength={4} onValueChange={(v) => log(v)} onComplete={(v) => log('done', v)} /><GlassNumberKeypad type="decimal" maxLength={3} onValueChange={(v) => log(v)} /><GlassNumberKeypad type="decimal" places={0} onValueChange={(v) => log(v)} /><GlassNumberKeypad type="phone" maxLength={1} onValueChange={(v) => log(v)} onComplete={(v) => log('done', v)} /></div>
export const Months = () => <form className="grid gap-4"><GlassMonthPicker aria-label="Range" min="2025-03" max="2026-10" defaultValue="2026-10" onValueChange={(v) => log(v)} today="2026-12-30" /><GlassMonthPicker aria-label="One" min="2026-05" max="2026-05" onValueChange={(v) => log(v)} today="2026-12-30" /><GlassMonthPicker aria-label="Old" defaultValue="0001-01" onValueChange={(v) => log(v)} /><GlassMonthPicker aria-label="Far" defaultValue="9999-12" onValueChange={(v) => log(v)} /><GlassMonthPicker aria-label="None" min="2027-01" max="2026-01" onValueChange={(v) => log(v)} today="2026-12-30" /></form>
export const Icons = () => { const [l, set] = useState(ICONS); const [v, setV] = useState<string | null>('pen'); W.set = set; W.all = ICONS; return <div className="flex gap-6"><GlassIconPicker aria-label="Icon" icons={l} value={v} onValueChange={(v) => { log(v); setV(v) }} /><GlassIconPanel icons={l} className="h-96" onValueChange={(v) => log('p', v)} /></div> }
export const Few = () => <div className="flex gap-6"><GlassIconPanel icons={ICONS.slice(0, 1)} onValueChange={(v) => log('1', v)} /><GlassIconPanel icons={[]} /></div>
export const Mask = () => <div className="grid gap-4">{['#', '(###)', 'SN-####', '@@-###', '#/#'].map((m) => <GlassMaskedInput key={m} aria-label={m} mask={m} onValueChange={(v, d) => log(v, d.text, d.complete)} />)}<GlassMaskedInput aria-label="two" mask={['###', '###-##']} onValueChange={(v, d) => log(v, d.text, d.complete)} /></div>
