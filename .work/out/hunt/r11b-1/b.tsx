import { startTransition, useRef, useState } from 'react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField } from '@/components/liquid-glass/glass-field'
import { GlassFieldset } from '@/components/liquid-glass/glass-field'
const w = window as any, at = () => new URLSearchParams(location.search).get('at')
export function Late() { const m = at(); const t = useRef<any>(0); const [s, ss] = useState(false), [c, sc] = useState(false), [r, sr] = useState('a'), [v, sv] = useState(20); w.now = [s, c, r, v]
  const late = (set: any) => (x: any) => { (w.log ??= []).push(x); if (m === 'late') setTimeout(() => set(x), 400); else if (m === 'debounce') { clearTimeout(t.current); t.current = setTimeout(() => set(x), 300) } else if (m === 'transition') startTransition(() => set(x)); else set(x) }
  return <div className="flex w-80 flex-col gap-4 p-5"><Switch label="S" checked={s} onChange={late(ss)} /><Checkbox label="C" checked={c} onChange={late(sc)} /><RadioGroup label="P" value={r} onChange={late(sr)} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /><RangeSlider label="V" value={v} onChange={late(sv)} /></div> }
const L = ['Slide to pay', 'Slide to confirm the order', 'Nach rechts schieben, um die Bestellung aufzugeben', 'გადაასრიალეთ შეკვეთის დასადასტურებლად']
export function Slides() { const W = +(at() ?? 288); return <div className="flex flex-col gap-3 p-3" style={{ width: W + 24 }}>{(['sm', 'md', 'lg', 'xl'] as any[]).flatMap((s) => L.map((l) => <div key={s + l} data-s={s + ' ' + l.slice(0, 16)}><GlassSlideToConfirm className="w-full" size={s} pendingLabel="Die Bestellung wird aufgegeben" successLabel="Ihre Bestellung ist aufgegeben" onConfirm={() => new Promise((ok) => setTimeout(ok, 1500))}>{l}</GlassSlideToConfirm></div>))}</div> }
const o = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]
export function Off() { const [d, set] = useState(true); return <div className="flex flex-col items-start gap-4 p-5"><button onClick={() => set(!d)}>flip</button><GlassField disabled={d}><GlassTabs name="t" aria-label="V1" defaultValue="a" options={o} /></GlassField><GlassFieldset disabled={d}><GlassTabs name="u" aria-label="V2" defaultValue="a" options={o} /></GlassFieldset><GlassField disabled={d}><GlassTabs name="x" aria-label="V3" disabled defaultValue="a" options={o} /></GlassField></div> }
