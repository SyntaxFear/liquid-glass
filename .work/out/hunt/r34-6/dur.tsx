import { useCallback, useState } from 'react'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
export { default as Basic } from '@/docs/demos/glass-duration-picker-basic'
export { default as Form } from '@/docs/demos/glass-duration-picker-form'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const M = 60000
export const Usage = () => { const [, set] = useState(0); const r = useCallback((e: any) => { (w().refs ??= []).push(!!e) }, []); return <><GlassDurationPicker ref={r} aria-label="Cook for" id="a" data-x="1" defaultValue={45 * M} step={5} onValueChange={(v) => { (w().log ??= []).push(v); set(v) }} /><GlassDurationPicker id="b" aria-label="Rest" units={['minutes', 'seconds']} min={0.5 * M} max={10 * M} onValueChange={(v) => (w().rest = v)} /></> }
export const Held = () => { const [v, set] = useState<number | null>(90 * M); w().put = set; return <><GlassDurationPicker id="a" aria-label="T" value={v} step={15} max={180 * M} onValueChange={(n) => { w().asked = n; if (n !== 60 * M) set(n) }} /><output>{String(v)}</output></> }
export const More = () => <><GlassDurationPicker id="d" aria-label="D" units={['seconds', 'days', 'hours', 'minutes']} defaultValue={86400000 + 3600000} /><GlassDurationPicker id="off" aria-label="O" disabled defaultValue={M} /><GlassDurationPicker id="ro" aria-label="R" readOnly defaultValue={M} intro={false} /><GlassDurationPicker id="de" aria-label="G" locale="de" units={['minutes']} className="w-full" /><form id="f" /><GlassDurationPicker id="n" aria-label="N" name="len" form="f" defaultValue={2 * M} /></>
