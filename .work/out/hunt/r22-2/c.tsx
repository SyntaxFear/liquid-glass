import { useEffect, useRef, useState } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string) => (...v: unknown[]) => void (w[n] = [...(w[n] ?? []), v.length > 1 ? v : v[0]])
const HALL = ['A', 'B', 'C'].map((label) => ({ label, seats: [1, 2, null, 3, 4].map((n) => (n ? `${label}${n}` : null)) }))
const SMALL = ['A', 'B'].map((label) => ({ label, seats: [1, 2].map((n) => `${label}${n}`) }))

export const Sent = () => <GlassForm className="flex w-96 max-w-full flex-col gap-5" onSubmit={async (v: any) => { log('sent')(v) }}>
  <GlassField name="gains"><GlassFieldLabel>Equalizer</GlassFieldLabel><GlassEqualizer /></GlassField>
  <GlassField><GlassFieldLabel>Filter</GlassFieldLabel><GlassXYPad x={{ label: 'Cutoff', name: 'cutoff' }} y={{ label: 'Resonance', name: 'res', min: 0, max: 1, step: 0.05 }} /></GlassField>
  <GlassField name="seats"><GlassFieldLabel>Seats</GlassFieldLabel><GlassSeatPicker rows={HALL} taken={['A3']} max={4} defaultValue={['B1']} /></GlassField>
  <div className="flex gap-3"><GlassFormSubmit>Send</GlassFormSubmit><GlassButton type="reset">Reset</GlassButton></div></GlassForm>
/** Undo, as a mixer has it: every commit is one step. */
export const Undo = () => {
  const [v, set] = useState([0, 0, 0]), [past, setPast] = useState<number[][]>([]); const last = useRef(v)
  const [xy, setXy] = useState({ x: 0.5, y: 0.5 })
  return <div><GlassEqualizer aria-label="E" bands={['Low', 'Mid', 'High']} value={v} onValueChange={set} onValueCommit={(n) => { log('commit')(n); setPast([...past, last.current]); last.current = n }} />
    <GlassButton disabled={!past.length} onClick={() => { const b = past.at(-1)!; setPast(past.slice(0, -1)); last.current = b; set(b) }}>Undo</GlassButton>
    <GlassXYPad aria-label="P" x={{ label: 'X', min: 0, max: 1, step: 0.01 }} y={{ label: 'Y', min: 0, max: 1, step: 0.01 }} value={xy} onValueChange={setXy} onValueCommit={log('xy')} /><output data-out="">{JSON.stringify([v, xy])}</output></div>
}
/** Kept elsewhere: a parent that answers late. */
export const Late = () => {
  const [e, setE] = useState([0, 0, 0]), [xy, setXy] = useState({ x: 50, y: 50 }), [s, setS] = useState<string[]>([])
  const l = (f: any) => (v: any) => setTimeout(() => f(v), 600)
  return <form><GlassEqualizer aria-label="E" name="e" bands={['Low', 'Mid', 'High']} value={e} onValueChange={l(setE)} /><GlassXYPad aria-label="P" x={{ name: 'x' }} y={{ name: 'y' }} value={xy} onValueChange={l(setXy)} /><GlassSeatPicker aria-label="S" name="s" rows={HALL} value={s} onValueChange={l(setS)} /></form>
}
/** Another show: another hall and other seats taken, the picker the same. */
export const Shows = () => { const [big, set] = useState(true); const [s, setS] = useState<string[]>([]); return <form><GlassSeatPicker aria-label="S" name="s" max={2} rows={big ? HALL : SMALL} taken={big ? ['A1'] : ['B1']} value={s} onValueChange={(v) => { log('told')(v); setS(v) }} /><button type="button" onClick={() => set(!big)}>Other show</button><output data-out="">{s.join()}</output></form> }
/** A thing that is steered, in a tab that is left. */
export const Steer = () => { const [p, set] = useState({ x: 0, y: 0 }), [tab, setTab] = useState('a'); return <div><GlassTabs aria-label="V" value={tab} onValueChange={setTab} options={[{ value: 'a', label: 'Stick' }, { value: 'b', label: 'Other' }]} />{tab === 'a' ? <GlassJoystick label="Camera" onValueChange={log('v')} onHold={({ x, y }, s) => { set((o) => ({ x: o.x + x * 200 * s, y: o.y + y * 200 * s })) }} /> : <p>Other view</p>}<output data-out="">{Math.round(p.x)},{Math.round(p.y)}</output></div> }
/** Bands that come later, from the player, and presets. */
export const Bands = () => { const [n, set] = useState(0); w.bands = set; const [v, setV] = useState<number[]>(); w.preset = setV; return <div><GlassEqualizer aria-label="E" bands={Array.from({ length: n }, (_, i) => `${i + 1}k`)} value={v} onValueChange={setV} /><output data-out="">{JSON.stringify(v)}</output></div> }
export const Big = () => <GlassSeatPicker aria-label="S" className="w-full" rows={Array.from({ length: 12 }, (_, r) => ({ label: String.fromCharCode(65 + r), seats: Array.from({ length: 24 }, (_, i) => `${String.fromCharCode(65 + r)}${i + 1}`) }))} tiers={[{ id: 'x', label: 'Balcony', price: '$32', tone: 'blue' }]} />
export const Beside = () => <div className="flex max-w-4xl flex-wrap items-start gap-5"><GlassEqualizer aria-label="E" defaultValue={[4, 2, -3, 0, 5, 7]} /><GlassXYPad aria-label="P" /><GlassJoystick label="Camera" /><GlassKnob label="Gain" defaultValue={40} /><GlassPanel className="p-5"><GlassSeatPicker aria-label="S" rows={HALL} taken={['A3', 'C1']} defaultValue={['B1', 'B2']} /></GlassPanel><GlassCard className="flex flex-col gap-3 p-5"><GlassEqualizer aria-label="E" bands={['Bass', 'Mid', 'Treble']} defaultValue={[4, 2, -3]} className="w-40" /><GlassJoystick size="sm" aria-label="x" /></GlassCard></div>
export const Early = () => { const [r, set] = useState<any[]>([]); w.rows = set; return <form><GlassSeatPicker aria-label="S" name="s" rows={r} defaultValue={['B1']} /></form> }
