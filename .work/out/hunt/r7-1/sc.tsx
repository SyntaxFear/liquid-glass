import { Activity, Suspense, use as useP, useDeferredValue, useOptimistic, useState, useTransition, startTransition, useRef } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassTable, GlassTableHeader, GlassTableBody, GlassTableRow, GlassTableHead, GlassTableCell } from '@/components/liquid-glass/glass-table'
import * as Di from '@/components/liquid-glass/glass-dialog'
const w: any = typeof window === 'undefined' ? {} : window
const say = (k: string, v: any) => (w.log ??= []).push(k + ':' + JSON.stringify(v))
const cache = new Map<string, any>()
const get = (k: string) => { if (!cache.has(k)) cache.set(k, new Promise((r) => setTimeout(() => r(k), 150))); return cache.get(k) }
const Slow = ({ q }: any) => { const t = performance.now(); while (performance.now() - t < 4); return <span>{q}</span> }
const Hits = ({ q }: any) => <p data-hits="">{q ? useP(get(q)) as string : 'none'}{Array.from({ length: 20 }, (_, i) => <Slow key={i} q="." />)}</p>
const F: any = {
  input: (v: any, s: any) => <GlassInput aria-label="f" clearable value={v} onValueChange={s} />,
  inputoc: (v: any, s: any) => <GlassInput aria-label="f" value={v} onChange={(e: any) => s(e.target.value)} />,
  area: (v: any, s: any) => <GlassTextarea aria-label="f" value={v} onChange={(e: any) => s(e.target.value)} />,
  pass: (v: any, s: any) => <GlassPasswordInput aria-label="f" value={v} onChange={(e: any) => s(e.target.value)} />,
  phone: (v: any, s: any) => <GlassPhoneInput aria-label="f" value={v} onValueChange={s} />,
  prompt: (v: any, s: any) => <GlassPromptInput aria-label="f" onSend={() => {}} value={v} onValueChange={s} {...({} as any)} />,
  rich: (v: any, s: any) => <GlassRichTextEditor aria-label="f" value={v} onValueChange={s} />,
}
// q is urgent, the hits suspend in a deferred render that holds the field too
const defer = (k: string) => () => { const [q, s] = useState(''); const d = useDeferredValue(q); w.v = q; return <div className="grid w-80 gap-4">{F[k](q, s)}<Suspense fallback="…"><Hits q={d} /></Suspense></div> }
// everything below one Suspense, the value in a transition
const trans = (k: string) => () => { const [q, s] = useState(''); const [p, start] = useTransition(); w.v = q; return <Suspense fallback="gone"><div className="grid w-80 gap-4" data-pending={p}>{F[k](q, (v: any) => start(() => s(v)))}<Hits q={q} /></div></Suspense> }
// told in the handler, and the page suspends urgently: the field is hidden and comes back
const urgent = (k: string) => () => { const [q, s] = useState(''); w.v = q; return <Suspense fallback="gone"><div className="grid w-80 gap-4">{F[k](q, s)}<Hits q={q} /></div></Suspense> }
const out: any = {}
for (const k in F) { out['defer-' + k] = defer(k); out['trans-' + k] = trans(k); out['urgent-' + k] = urgent(k) }
Object.assign(out, {
  opt: () => { const [on, s] = useState(false); const [o, so] = useOptimistic(on); const [n, sn] = useState(20); const [no, sno] = useOptimistic(n)
    return <div className="grid w-80 gap-4"><Switch label="works" checked={o} onChange={(v) => startTransition(async () => { so(v); await new Promise((r) => setTimeout(r, 400)); s(v) })} /><Refuse /><RangeSlider label="sl" min={0} max={100} value={no} onChange={(v) => startTransition(async () => { sno(v); await new Promise((r) => setTimeout(r, 300)); sn(v); say('sl', v) })} /></div> },
  act: () => { const [m, s] = useState<any>('visible'); const [v, sv] = useState('abc'); w.mode = s; w.setv = sv; return <Activity mode={m}><div className="grid w-80 gap-4">{F.input(v, sv)}{F.phone(v === 'abc' ? '' : v, () => {})}<RangeSlider label="sl" value={v.length} min={0} max={10} onChange={() => {}} /><RadioGroup label="r" options={[{ value: 'abc', label: 'abc' }, { value: 'x', label: 'x' }] as any} value={v} onChange={sv} /></div></Activity> },
  forced: () => <div className="flex flex-wrap gap-4"><GlassSoftButton>Soft</GlassSoftButton><GlassSoftButton variant="solid">Solid</GlassSoftButton><GlassSoftButton variant="destructive">Destr</GlassSoftButton><GlassSoftButton variant="bare">Bare</GlassSoftButton><GlassButton>Glass</GlassButton><GlassChip onClick={() => {}}>Chip</GlassChip><GlassChip selected onClick={() => {}} {...({} as any)}>On</GlassChip><Di.GlassDialog><Di.GlassDialogTrigger>open</Di.GlassDialogTrigger><Di.GlassDialogContent><Di.GlassDialogTitle>T</Di.GlassDialogTitle><Di.GlassDialogFooter><Di.GlassDialogClose>No</Di.GlassDialogClose><Di.GlassDialogClose variant="solid">Yes</Di.GlassDialogClose></Di.GlassDialogFooter></Di.GlassDialogContent></Di.GlassDialog></div>,
})
function Refuse() { const [on] = useState(false); const [o, so] = useOptimistic(on); return <Switch label="fails" checked={o} onChange={(v) => startTransition(async () => { so(v); await new Promise((r) => setTimeout(r, 400)) })} /> }
export default out
